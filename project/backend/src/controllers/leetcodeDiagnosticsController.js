const axios = require('axios');

const TAG_QUERY = `
  query skillStats($username: String!) {
    matchedUser(username: $username) {
      tagProblemCounts {
        advanced { tagName problemsSolved }
        intermediate { tagName problemsSolved }
        fundamental { tagName problemsSolved }
      }
      submitStats {
        acSubmissionNum { difficulty count }
      }
    }
  }
`;

// @route GET /api/leetcode-diagnostics/:username
async function getLeetcodeDiagnostics(req, res) {
  const { username } = req.params;

  let response;
  try {
    response = await axios.post(
      'https://leetcode.com/graphql',
      { query: TAG_QUERY, variables: { username } },
      { headers: { 'Content-Type': 'application/json' }, timeout: 10000 }
    );
  } catch (err) {
    return res.status(502).json({ message: "Could not reach LeetCode's API — it is unofficial and occasionally blocks server IPs. Try again shortly." });
  }

  const matched = response.data?.data?.matchedUser;
  if (!matched) return res.status(404).json({ message: `LeetCode user "${username}" not found` });

  const allTags = [
    ...matched.tagProblemCounts.fundamental,
    ...matched.tagProblemCounts.intermediate,
    ...matched.tagProblemCounts.advanced,
  ];

  // DSA Weakness Heatmap — real: topics with the fewest solved problems relative to the max.
  const maxSolved = Math.max(1, ...allTags.map((t) => t.problemsSolved));
  const weaknessHeatmap = allTags
    .map((t) => ({ topic: t.tagName, solved: t.problemsSolved, strength: Math.round((t.problemsSolved / maxSolved) * 100) }))
    .sort((a, b) => a.strength - b.strength)
    .slice(0, 10);

  const totalSolved = matched.submitStats.acSubmissionNum.find((s) => s.difficulty === 'All')?.count || 0;

  // Next-problem suggestions — real logic: recommend the weakest real topics first.
  const nextProblems = weaknessHeatmap.slice(0, 5).map((w) => ({
    topic: w.topic,
    suggestion: `Practice 2-3 ${w.topic} problems (currently your weakest tag at ${w.solved} solved)`,
  }));

  res.status(200).json({
    username,
    weaknessHeatmap,
    nextProblems,
    totalSolved,
    unavailable: [
      { feature: 'companyReadiness', message: "LeetCode has no public API mapping solved problems to a specific company's real question bank." },
      { feature: 'complexityTrend', message: "LeetCode's API doesn't expose per-submission time/space complexity." },
    ],
    note: 'Weakness heatmap and next-problem suggestions are computed from your real solved-by-tag data.',
  });
}

module.exports = { getLeetcodeDiagnostics };
