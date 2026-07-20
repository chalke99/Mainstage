# AI judgement review

Mainstage's first AI boundary has one narrow responsibility: review a compact evidence packet produced by the deterministic engine, challenge weak assumptions, and return a concise DJ-facing second opinion.

The evidence packet is versioned and contains the Performance Brief, library audit, top three releases with score breakdowns, the rule-engine verdict, and known limitations. The response contract contains a verdict, agreements, disagreements, evidence used, and assumptions challenged.

The AI review cannot rerank releases, mutate the Performance Strategy, add tracks, or replace the deterministic result. The rule engine remains the product fallback. Provider credentials stay in the native process and are never compiled into the web application.
