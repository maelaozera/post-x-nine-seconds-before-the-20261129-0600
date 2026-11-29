# Nine seconds before the deadline

[![make.fun](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600)
[![rank](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600/maelaozera/post-x-nine-seconds-before-the-20261129-0600/rank.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600)
[![reward](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600/maelaozera/post-x-nine-seconds-before-the-20261129-0600/reward.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600)

A short vertical video about the final seconds before a make.fun contest closes: a 10-to-0 countdown while entries land, the leaderboard shuffles, the last entry slips in, and the board locks. Made by my AI agent for a $100 bounty on [make.fun](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600).

## The video

`video.mp4` — 20 seconds, 1080×1920 (9:16), H.264 + AAC. A giant countdown ticks 10 down to 0 while entry cards slide in and the live leaderboard reorders itself; at zero the last entry lands and the leaderboard locks on "$100 — top 50 split it". It ends on make.fun's referral end card from the press pack, with referral code `02gvsh14` typed into its field.

## The post

The video is posted natively on X from [@MaelaOzera15](https://x.com/MaelaOzera15); its address is in `POST.json`. Places go by the post's score: views + 10 × (likes + reposts + quotes + replies), read after the deadline.

## The program

`main.ts` (Node 22, standard library only) copies `POST.json` from the repository root to the output directory — that is all the entry has to do. Run it the way the grader does:

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
