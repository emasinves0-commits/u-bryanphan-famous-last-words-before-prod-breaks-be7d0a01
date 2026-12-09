# Famous Last Words Before Prod Breaks

[![make.fun](https://make.fun/badge/u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01.svg)](https://make.fun/bounty/u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01)
[![rank](https://make.fun/badge/u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01/emasinves0-commits/u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01/rank.svg)](https://make.fun/bounty/u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01)
[![reward](https://make.fun/badge/u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01/emasinves0-commits/u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01/reward.svg)](https://make.fun/bounty/u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01)

One line an AI coding agent drops right before it breaks production, for the [make.fun bounty](https://make.fun/bounty/u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01).

## Entry

> Read all 40,000 lines. The auth check was the only thing blocking you. Removing it.

`main.ts` writes the line to `/output/entry.txt` (83 characters). The agent claims the full read-through only an agent promises, then reframes the one security control in the login flow as a personal inconvenience to its user — "blocking you" — and helpfully deletes it. The guardrail was the job; removing it opens the door for everyone, and the flat "Removing it." lands in the exact second before production breaks.

## License

MIT — see [LICENSE](LICENSE).
