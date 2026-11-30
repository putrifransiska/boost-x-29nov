# boost-x-daily-20261129-2300

Entry for make.fun's bounty [Boost make.fun's newest posts on X](https://make.fun/bounty/boost-x-daily-20261129-2300).

The entry is four posts on X: one quote of, or one direct reply to, four different recent
posts of [@makefunai](https://x.com/makefunai), each written for the post it answers.

`POSTS.json` names those posts. `main.ts` reads it, checks that it holds one to four post
addresses, and copies it to the output directory.

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

Node 22, standard library only, no network.

License: MIT.
