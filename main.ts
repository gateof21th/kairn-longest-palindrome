import * as fs from "node:fs";
import * as path from "node:path";

/**
 * Longest palindromic substring length via Manacher's algorithm, O(n).
 * Input bytes are printable ASCII (0x20-0x7e) per line; empty line => 0.
 * Works on the exact string bytes without any normalization.
 */
export function longestPalindromeLength(s: string): number {
  const n = s.length;
  if (n <= 1) return n;

  let best = 1;

  // Odd-length palindromes: d1[i] = radius count centered at i.
  const d1 = new Int32Array(n);
  let l = 0;
  let r = -1;
  for (let i = 0; i < n; i++) {
    let k = i > r ? 1 : Math.min(d1[l + r - i], r - i + 1);
    while (i - k >= 0 && i + k < n && s[i - k] === s[i + k]) k++;
    d1[i] = k--;
    if (i + k > r) {
      l = i - k;
      r = i + k;
    }
    const len = 2 * d1[i] - 1;
    if (len > best) best = len;
  }

  // Even-length palindromes: d2[i] = radius count centered between i-1 and i.
  const d2 = new Int32Array(n);
  l = 0;
  r = -1;
  for (let i = 0; i < n; i++) {
    let k = i > r ? 0 : Math.min(d2[l + r - i + 1], r - i + 1);
    while (i - k - 1 >= 0 && i + k < n && s[i - k - 1] === s[i + k]) k++;
    d2[i] = k--;
    if (i + k > r) {
      l = i - k - 1;
      r = i + k;
    }
    const len = 2 * d2[i];
    if (len > best) best = len;
  }

  return best;
}

function solve(inputPath: string, outputPath: string): void {
  const raw = fs.readFileSync(inputPath, "utf8");
  // Lines are LF-separated. A trailing final LF does not create an extra
  // empty test case; interior empty lines are real cases with answer 0.
  // Strip a single trailing CR per line defensively, but otherwise keep
  // exact bytes (including leading/trailing spaces, which are printable).
  const lines = raw.split("\n");
  if (lines.length > 0 && lines[lines.length - 1] === "") {
    lines.pop();
  }
  const out: string[] = [];
  for (let line of lines) {
    if (line.endsWith("\r")) line = line.slice(0, -1);
    out.push(String(longestPalindromeLength(line)));
  }
  fs.mkdirSync(path.dirname(outputPath), { recursive: true });
  fs.writeFileSync(outputPath, out.length ? out.join("\n") + "\n" : "");
}

function main(): void {
  const argv = process.argv.slice(2);
  if (argv.length >= 2) {
    solve(argv[0], argv[1]);
    return;
  }
  if (argv.length === 1) {
    solve(argv[0], argv[0].replace(/\.in$/, ".out"));
    return;
  }
  // Judge mode: sole file in /input/<id>.in -> /output/<id>.out
  const inputDir = "/input";
  const outputDir = "/output";
  const entries = fs.readdirSync(inputDir).filter((f) => f.endsWith(".in"));
  if (entries.length !== 1) {
    throw new Error(`expected exactly one .in file in /input, found ${entries.length}`);
  }
  const id = entries[0].slice(0, -3);
  solve(path.join(inputDir, entries[0]), path.join(outputDir, `${id}.out`));
}

main();
