const replayCases = {
  complete:{label:"Complete evidence", source:"SYN-014", required:3, observed:3, entry:100, exit:101.2},
  missing:{label:"Missing observation", source:"SYN-015", required:3, observed:2, entry:100, exit:101.2}
};

function replay(caseId, frictionId) {
  const row = replayCases[caseId];
  const friction = frictionId === "higher" ? 0.008 : 0.002;
  const eligible = row.observed >= row.required;
  const gross = eligible ? row.exit-row.entry : null;
  const cost = eligible ? (row.entry+row.exit)*friction : null;
  return {
    caseId:row.source, events:[
      ["Observation",row.observed+" of "+row.required+" required records"],
      ["Decision",eligible ? "Eligible for the paper scenario" : "No action · incomplete evidence"],
      ["Outcome",eligible ? "Fixed synthetic entry and exit replayed" : "No simulated position or P&L"]
    ], eligible, gross, cost, net:eligible ? gross-cost : null
  };
}

export { replay };
