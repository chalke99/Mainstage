use serde::{Deserialize, Serialize};
use serde_json::{json, Value};

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase")]
struct EvidencePacket {
    version: String,
    performance_brief: Value,
    library_audit: Value,
    discovery_snapshot: Value,
    top_ranked_releases: Value,
    rule_engine_verdict: String,
    known_limitations: Value,
}

#[derive(Debug, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
struct AiJudgementReview {
    verdict: String,
    agreements: Vec<String>,
    disagreements: Vec<String>,
    evidence_used: Vec<String>,
    challenged_assumptions: Vec<String>,
}

#[tauri::command]
async fn review_judgement(evidence: EvidencePacket) -> Result<AiJudgementReview, String> {
    let api_key = std::env::var("OPENAI_API_KEY")
        .map_err(|_| "OPENAI_API_KEY is not configured for this app session.".to_string())?;
    let evidence_json = serde_json::to_string(&json!({
        "version": evidence.version,
        "performanceBrief": evidence.performance_brief,
        "libraryAudit": evidence.library_audit,
        "discoverySnapshot": evidence.discovery_snapshot,
        "topRankedReleases": evidence.top_ranked_releases,
        "ruleEngineVerdict": evidence.rule_engine_verdict,
        "knownLimitations": evidence.known_limitations,
    }))
    .map_err(|error| format!("Could not prepare the review evidence: {error}"))?;

    let request = json!({
        "model": "gpt-5.6",
        "store": false,
        "reasoning": { "effort": "medium" },
        "max_output_tokens": 1200,
        "instructions": "You are reviewing Mainstage's deterministic musical judgement for an experienced DJ. Challenge weak assumptions and produce one concise DJ-facing recommendation. Treat the supplied evidence as complete: do not invent audio characteristics, BPM, key, crowd response, ownership, or transition quality. Distinguish agreement from disagreement. You are a second opinion only: do not claim to alter the ranking or make the DJ's decision. Use direct DJ language and keep every list compact.",
        "input": [{
            "role": "user",
            "content": [{
                "type": "input_text",
                "text": format!("Review this versioned Mainstage evidence packet:\n{evidence_json}")
            }]
        }],
        "text": {
            "verbosity": "low",
            "format": {
                "type": "json_schema",
                "name": "mainstage_judgement_review",
                "strict": true,
                "schema": {
                    "type": "object",
                    "additionalProperties": false,
                    "properties": {
                        "verdict": { "type": "string" },
                        "agreements": { "type": "array", "items": { "type": "string" } },
                        "disagreements": { "type": "array", "items": { "type": "string" } },
                        "evidenceUsed": { "type": "array", "items": { "type": "string" } },
                        "challengedAssumptions": { "type": "array", "items": { "type": "string" } }
                    },
                    "required": ["verdict", "agreements", "disagreements", "evidenceUsed", "challengedAssumptions"]
                }
            }
        }
    });

    let response = reqwest::Client::new()
        .post("https://api.openai.com/v1/responses")
        .bearer_auth(api_key)
        .json(&request)
        .send()
        .await
        .map_err(|error| format!("The AI review service could not be reached: {error}"))?;
    let status = response.status();
    let body: Value = response
        .json()
        .await
        .map_err(|error| format!("The AI review returned an unreadable response: {error}"))?;

    if !status.is_success() {
        let message = body.pointer("/error/message").and_then(Value::as_str).unwrap_or("OpenAI rejected the review request.");
        return Err(format!("AI review failed ({status}): {message}"));
    }

    let output_text = body
        .get("output")
        .and_then(Value::as_array)
        .into_iter()
        .flatten()
        .flat_map(|item| item.get("content").and_then(Value::as_array).into_iter().flatten())
        .find_map(|content| (content.get("type").and_then(Value::as_str) == Some("output_text")).then(|| content.get("text").and_then(Value::as_str)).flatten())
        .ok_or_else(|| "GPT-5.6 returned no review text.".to_string())?;

    serde_json::from_str(output_text).map_err(|error| format!("GPT-5.6 returned an invalid review contract: {error}"))
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .invoke_handler(tauri::generate_handler![review_judgement])
        .run(tauri::generate_context!())
        .expect("error while running Mainstage");
}
