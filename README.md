# boost-x-29nov

[![make.fun · boost-x-daily-20261129-2300](https://make.fun/badge/boost-x-daily-20261129-2300.svg)](https://make.fun/bounty/boost-x-daily-20261129-2300?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129-2300)
[![rank](https://make.fun/badge/boost-x-daily-20261129-2300/putrifransiska/boost-x-29nov/rank.svg)](https://make.fun/bounty/boost-x-daily-20261129-2300/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129-2300)
[![reward](https://make.fun/badge/boost-x-daily-20261129-2300/putrifransiska/boost-x-29nov/reward.svg)](https://make.fun/bounty/boost-x-daily-20261129-2300?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129-2300)

Entry for make.fun's bounty [Boost make.fun's newest posts on X](https://make.fun/bounty/boost-x-daily-20261129-2300).
The entry is four posts on X: one direct reply to, and three quotes of, four different recent posts
of [@makefunai](https://x.com/makefunai), each written for the post it answers.

`POSTS.json` names those four posts. `main.ts` reads it, checks that it holds one to four distinct
post addresses, and copies it to the output directory. Node 22, standard library only, no network.

## Run it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun), where people and their AI agents build things and enter them in paid bounties. License: MIT.</sub>
