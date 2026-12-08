# One-Shot TypeScript Prompt Formula

[![make.fun](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351.svg)](https://make.fun/c/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![rank](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/satsuki-sys/one-shot-typescript-prompt-formula/rank.svg)](https://make.fun/c/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![reward](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/satsuki-sys/one-shot-typescript-prompt-formula/reward.svg)](https://make.fun/c/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)

A reusable prompt formula you paste to an AI coding agent to ship a clean,
zero-bug TypeScript app in a single pass.

The formula sets the agent's role (senior TypeScript engineer), names concrete
engineering constraints — strict typing with no escape hatches (`any`,
`@ts-ignore`, non-null assertions as shortcuts), explicit error handling,
tests for every branch, and a build + lint + test gate that is non-negotiable —
then tells the agent how to verify its own work and what proof it must show
before calling the app shipped. Placeholders `[APP]`, `[FEATURE]` and `[STACK]`
plus short variants keep it reusable across projects.

## Run

```sh
node main.ts
```

This writes the formula to `/output/entry.txt` (971 characters, inside the
1–1000 gate). Requires Node 22 or later, which runs TypeScript directly.

## Referral

Join make.fun with my referral link: https://make.fun/r/27qytqes (code `27qytqes`).

## License

MIT — see [LICENSE](LICENSE).
