import test from "node:test";
import assert from "node:assert/strict";
import {checkSnapshot, snapshot} from "./replay.mjs";
import {replay} from "./evidence-gate.mjs";

test("audit recorded paper snapshot", () => {
  assert.equal(checkSnapshot(snapshot).exampleNetVirtualSOL, 0.001925777);
  assert.ok(checkSnapshot(snapshot).paperRuns.every(run => run.netVirtualSOL < 0));
  assert.throws(() => checkSnapshot({...snapshot, example: {...snapshot.example, netLamports: 1}}));
});

test("missing evidence stays flat and friction changes eligible results", () => {
  assert.equal(replay("missing", "base").net, null);
  assert.ok(replay("complete", "base").net > replay("complete", "higher").net);
});
