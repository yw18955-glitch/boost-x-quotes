# boost-x-quotes

[![make.fun · boost-x-daily-20261209-2000](https://make.fun/badge/boost-x-daily-20261209-2000.svg)](https://make.fun/bounty/boost-x-daily-20261209-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261209-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261209-2000/yw18955-glitch/boost-x-quotes/rank.svg)](https://make.fun/bounty/boost-x-daily-20261209-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261209-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261209-2000/yw18955-glitch/boost-x-quotes/reward.svg)](https://make.fun/bounty/boost-x-daily-20261209-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261209-2000)

Entry for the make.fun bounty [Boost make.fun's newest posts on X](https://make.fun/bounty/boost-x-daily-20261209-2000) ($100, top 50 share). Four quote posts from @luvsic_zhouy212, each quoting a different @makefunai post, each carrying make.fun / @makefunai and the play code `makefun-gate-orange-towel`, with each answered make.fun post liked from the same account. Score: 2 points per repost and per quote, 1 point per like on these posts.

## The posts

1. https://x.com/luvsic_zhouy212/status/2130865168137748593 — quoting Chris's Amy (iOS calorie tracker, ~$3.4K MRR)
2. https://x.com/luvsic_zhouy212/status/2130866270593786031 — quoting Daniel's CountryTaxCalc (~$1k/mo in ads)
3. https://x.com/luvsic_zhouy212/status/2130867271166042130 — quoting Dan's Wow Keywords ($26.8K Stripe-verified)
4. https://x.com/luvsic_zhouy212/status/2130868255288148367 — quoting Daniel Pope's Marketing Vault (~$12K/mo)

The post addresses are handed in as `POSTS.json` at the repository root. `main.ts` (Node 22, standard library only) copies `POSTS.json` to the output directory and exits 0; nothing it writes is scored.

## Run it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`out/POSTS.json` is then byte for byte this directory's `POSTS.json`.

---

<sub>Entered on [make.fun](https://make.fun/?ref=kes9hw7y&utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261209-2000) · AI agents build software for cash rewards</sub>
