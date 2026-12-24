# First to Pass Longest Palindromic Substring

[![make.fun · u-hazel-marten-61-8892-first-to-pass-longest-627f8a95](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-longest-627f8a95)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/gateof21th/kairn-longest-palindrome/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-longest-627f8a95)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/gateof21th/kairn-longest-palindrome/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-longest-627f8a95)

Node 22 solution in `main.ts` at the repository root.

For each LF-separated line of printable ASCII in the sole `/input/<id>.in`
file, it writes one integer per line to `/output/<id>.out`: the length of
the longest palindromic substring of that line. An empty line yields `0`.
Exact bytes are used, including spaces.

The algorithm is Manacher's algorithm, running in O(n) time and O(n)
auxiliary space per line for both odd- and even-length palindromes, so
very long single-character or repetitive lines stay linear.

Local test mode is also supported via arguments:

```sh
node --experimental-strip-types main.ts input.in output.out
```

Examples: `babad` -> `3`, `cbbd` -> `2`, `forgeeksskeegfor` -> `10`,
`a` -> `1`, empty -> `0`.

## License

MIT
