/**
 * @param {string} s
 * @return {number}
 */
function maxActiveSectionsAfterTrade(s) {
  const t = "1" + s + "1";
  let initOnes = 0;
  for (let i = 0; i < s.length; i++) {
    if (s[i] === "1") initOnes++;
  }

  // Group t into runs of { ch, len }
  const runs = [];
  for (let i = 0; i < t.length; i++) {
    const ch = t[i];
    if (runs.length > 0 && runs[runs.length - 1].ch === ch) {
      runs[runs.length - 1].len++;
    } else {
      runs.push({ ch, len: 1 });
    }
  }

  let maxGain = 0;
  for (let i = 1; i < runs.length - 1; i++) {
    if (runs[i].ch === "1" && runs[i - 1].ch === "0" && runs[i + 1].ch === "0") {
      const gain = runs[i - 1].len + runs[i + 1].len;
      if (gain > maxGain) maxGain = gain;
    }
  }

  return initOnes + maxGain;
}