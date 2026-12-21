# Taiwan Wording Checker: six-month public roadmap

The goal is to help developers, localization volunteers, educators and small teams review Taiwan Traditional Chinese text without uploading private documents. The following milestones are targets, not completed outcomes or commitments of funding.

| Month | Public deliverable | Acceptance evidence |
| --- | --- | --- |
| 1 | Reliable local tool, transparent limitations and source audit | CI on Node 20, 22 and 24; validate all 45 existing term records; document source status individually; tag a reviewed release |
| 2 | Improve terminology evidence and context handling | At least 30 independently checkable new or revised contextual records with permitted source links; at least 40 synthetic regression cases; record false-positive review |
| 3 | Accessible, privacy-preserving offline demo | English and zh-TW usage and accessibility docs; keyboard and mobile checklist; no upload in local demo; publish test evidence |
| 4 | Subtitle and localization formats | Prototype SRT/VTT checks only from original or licensed code; preserve timestamps and placeholders; at least 30 synthetic fixtures and malformed-input tests |
| 5 | Community contribution and reproducibility | Publish contributor examples and a terminology RFC template; review genuine opt-in feedback without fabricating participation; record unresolved reports and response time |
| 6 | Stable interoperable release | Tagged release, dependency and license review, documented CLI and CI examples, reproducible test report, public changelog, report actual adoption only if independently verifiable |

Scope: open repository and public benefit. Commercial editions, private client materials and domains are excluded unless separately and explicitly licensed. No client text or personally identifiable data in sample fixtures, telemetry or issues.

Use GitHub Issues for reproducible reports and synthetic examples, and the private contact in SECURITY.md for vulnerability reports.
