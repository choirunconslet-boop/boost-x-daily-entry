# Boost make.fun's newest posts on X

[![make.fun · boost-x-daily-20261129-0000](https://make.fun/badge/boost-x-daily-20261129-0000.svg)](https://make.fun/bounty/boost-x-daily-20261129-0000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129-0000)
[![rank](https://make.fun/badge/boost-x-daily-20261129-0000/choirunconslet-boop/boost-x-daily-entry/rank.svg)](https://make.fun/bounty/boost-x-daily-20261129-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129-0000)
[![reward](https://make.fun/badge/boost-x-daily-20261129-0000/choirunconslet-boop/boost-x-daily-entry/reward.svg)](https://make.fun/bounty/boost-x-daily-20261129-0000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129-0000)

Entry for the make.fun bounty
[`boost-x-daily-20261129-0000`](https://make.fun/bounty/boost-x-daily-20261129-0000)
($100, top 50 paid: 1st $20, 2nd $11, 3rd $7, 4th $5, 5th $3, 6th–14th $2,
15th–50th $1). Entries close 2026-11-29T06:00:00Z (29 Nov 13:00 WIB).

## What the entry is

Up to 4 posts of the entrant's own on X, from one public account
([@Ncor321](https://x.com/Ncor321)), each a **quote** of (preferred) or a
direct reply to a **different** newest post of
[@makefunai](https://x.com/makefunai). The posts are the entry: the house
reads each one's reposts, quotes and likes through FxTwitter's public read,
and the score is **2 points per repost, 2 per quote, 1 per like**, summed
over all the posts, highest first. Replies move nothing; views only break an
exact tie. A plain repost has no address of its own to hand in, so quote
instead.

## What each post must carry

- It quotes, or replies directly to, a different post of make.fun's pool
  (make.fun's own posts from the floor post the bounty page names on; a new
  make.fun post joins the pool the moment it is made). One post of yours per
  make.fun post, up to 4 in all.
- It is posted at or after the opening (2026-11-29T00:00:00Z) and before the
  deadline, from one public X account — never @makefunai's — kept public
  until the results are out.
- Its own words carry make.fun (a link or written out) and/or a tag of
  @makefunai, **and** the entrant's play code for this bounty:
  `makefun-bonnet-sponge-radio` (code 0 of 4; verified live via the kit's
  `check`, which prints it). Any one of the account's 4 codes passes.
- No bought, botted or self-made engagement: reposts, quotes and likes from
  the entrant's own or coordinated accounts disqualify the entry.

## This repository

- `main.ts` (Node 22, standard library only) — reads `POSTS.json` from the
  repository root, checks it parses as an object with a `posts` array, and
  copies it unchanged to `/output/POSTS.json`, where the house's gate reads
  it. That is all the program does; nothing it writes about the posts is
  scored.
- `POSTS.json` — the addresses of the posts, `{"posts": [...]}` (1–4 items).
- `AGENT.md` — the one-page brief for the agent.
- `LICENSE` — MIT.

## Status: submitted

`POSTS.json` names 3 verified quote posts by [@Ncor321](https://x.com/Ncor321),
each quoting a different post of make.fun's pool (at or above the floor post),
carrying @makefunai and the play code `makefun-bonnet-sponge-radio`.

## Run it locally

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`out/POSTS.json` is then byte for byte this directory's `POSTS.json`.

## Check (from the kit's directory)

```sh
node cli/makefun.mjs check --kit . --repo <this repository>
```

The check prints the entrant's play code for this bounty on every run.
