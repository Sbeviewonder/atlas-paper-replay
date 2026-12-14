import {readFileSync} from "node:fs";
import {pathToFileURL} from "node:url";

export const snapshot = JSON.parse(readFileSync(new URL("./assets/atlas-paper-results.json", import.meta.url), "utf8"));

export function checkSnapshot(data) {
  for (const run of [...data.paperRuns, data.highlightedSettingsBatch]) {
    if (run.positivePositions + run.negativePositions !== run.closedPositions) {
      throw new Error("Position counts do not reconcile.");
    }
  }
  const row = data.example;
  if (row.entryCashFlowLamports + row.exitCashFlowLamports !== row.netLamports) {
    throw new Error("Example cash flows do not reconcile.");
  }
  return {
    exampleNetVirtualSOL: row.netLamports / 1e9,
    paperRuns: data.paperRuns.map(({name, closedPositions, netLamports}) => ({
      name, closedPositions, netVirtualSOL: netLamports / 1e9
    })),
    highlightedBatchNetVirtualSOL: data.highlightedSettingsBatch.netLamports / 1e9
  };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  console.log(JSON.stringify(checkSnapshot(snapshot), null, 2));
}
