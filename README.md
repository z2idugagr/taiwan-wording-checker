# Taiwan Wording Checker

Catch mainland wording in Taiwan Chinese copy, with a small open checker and a sourced term list.

Online version: https://locrank.com/en/checker/?utm_source=github&utm_medium=readme&utm_campaign=taiwan-wording-checker

Capafy edition (41-term list, runs locally, no network, no credentials, US$9.99 one time): https://capafy.ai/zh/agent/taiwan-wording-checker/6621124505

Free checklist: https://zidug.gumroad.com/l/taiwan-wording-checklist-free

Batch subtitle converter (Simplified to Taiwan Traditional terms, SRT/VTT/ASS, runs locally): https://locrank.com/converter/?utm_source=github&utm_medium=readme&utm_campaign=taiwan-wording-checker

Free subtitle QA (overlap, CPS, line length, gaps, CSV report, files never uploaded): https://hankloc.com/try/?utm_source=github&utm_medium=readme&utm_campaign=taiwan-wording-checker

More free tools (quiz, subtitle and game UI checks): https://locrank.com/test-center/?utm_source=github&utm_medium=readme&utm_campaign=taiwan-wording-checker

Free API (single and batch checks, no sign-up or key for the free tier): https://locrank.com/api/?utm_source=github&utm_medium=readme&utm_campaign=taiwan-wording-checker

Support this open tool: https://ko-fi.com/locrank

## Quick start

```js
import { check } from "./src/index.js";
console.log(check("這個軟件在服務器上播放視頻"));
```

Output includes hits with Taiwan suggestions, a fixed draft, and a simple reproducible score.

Command line, from a clone of this repository:

```bash
node src/cli.js "這個軟件在服務器上播放視頻"
echo "登錄網絡" | node src/cli.js --json
```

## LocRank Quality Score (lqs-v1)

Score = max(0, 100 - S1*10 - S2*4 - S3*1). S1 covers money, account, legal and security wording; S2 covers confirmed non-Taiwan terms; context hints never deduct. Bands: A 95-100, B 85-94, C 70-84, D 50-69, E 0-49. Same text, same termbase version, same score, locally and in the cloud API. Methodology and history: https://locrank.com/quality-score/

## GitHub Action

Gate pull requests on Taiwan wording quality. Runs on your runner; no text leaves it.

```yaml
- uses: actions/checkout@v4
- uses: z2idugagr/taiwan-wording-checker@main
  with:
    files: "README.md docs/zh-tw.md"
    min-score: "85"
```

## Badge and embed

Issue a verifiable badge from a real API check (score, band, termbase version, date, 90-day expiry; raw text is never stored): `POST https://locrank-checker-api.z2idugagr.workers.dev/v1/badge` with `{"text": "..."}`. Scores cannot be bought. Rules: https://locrank.com/quality-score/

Embed the free checker on any site:

```html
<iframe src="https://locrank.com/embed/checker/?ref=github-readme" width="100%" height="420" style="border:0" title="LocRank Taiwan wording checker" loading="lazy"></iframe>
```

## Limits

Finite term list. Context judgment is limited. This tool does not replace native review and does not guarantee zero errors. Examples: 菜單 is correct in restaurant context, 質量 can mean physical mass, 皮膚 is correct in beauty context. Review every hit in context.

## Data

data/terms.official.json contains 45 official terms (termbase 1.2-draft, same list as the cloud API) with category, context, and verification date. Pending terms are not published.

## Reliability and contribution

Run `npm test` from a clone using Node 20 or newer. The composite Action accepts up to 100 whitespace-separated literal relative files (no spaces or shell special characters in filenames) and an integer threshold from 0 to 100. It rejects files outside the checkout. It reports scores without printing inspected text.

The term list has known source citation gaps: see [source evidence](SOURCE-EVIDENCE.md). See the [six-month roadmap](ROADMAP.md) and [release checklist](RELEASE-CHECKLIST.md).

## License

Code: Apache-2.0. Term data: CC BY 4.0, attribution to LocRank with a link to this repository. LocRank name and logo are not licensed.

## 繁體中文

檢查台灣中文文案中的大陸用詞，附來源詞庫。線上版見上方連結。詞庫有限，情境判斷有限，不取代母語審校，請逐項依情境確認。
