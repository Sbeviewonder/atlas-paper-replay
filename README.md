# Atlas Paper Replay

A public audit of recorded paper-trading results with a separate synthetic replay of the evidence gate. The snapshot reports both complete November 2026 run totals, a four-position tuning slice, and one recorded position with entry and exit cash flows.

```powershell
node replay.mjs
node --test
```

Both complete runs finished negative. The highlighted tuning slice finished positive at 0.396535735 virtual SOL over four positions. The source results label the run settings and provide the exact integer amounts in lamports. The repository verifies the shipped summary and example cash flows. Raw ledgers and execution infrastructure are outside the scope of this reproduction.

The synthetic replay compares a complete case against an incomplete case, then measures how different execution-cost assumptions affect the eligible result. The recorded outcomes are simulated under changing settings and cannot establish out-of-sample performance.

[Atlas case study](https://sbeviewonder.github.io/case-studies/atlas.html) · [Interactive results and synthetic replay](https://sbeviewonder.github.io/demos.html#atlas)
