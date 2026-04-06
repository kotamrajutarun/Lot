// Validate the sample Lotto 6/49 draws
const sampleDraws = [
  { mains: [7, 18, 33, 38, 43, 46], bonus: 9 },
  { mains: [20, 23, 38, 39, 40, 45], bonus: 21 },
  { mains: [7, 18, 32, 38, 43, 49], bonus: 9 },
  { mains: [7, 18, 32, 43, 45, 49], bonus: 9 },
  { mains: [1, 2, 10, 23, 27, 49], bonus: 5 },
  { mains: [3, 4, 20, 32, 33, 45], bonus: 13 },
  { mains: [3, 5, 8, 23, 34, 48], bonus: 22 },
  { mains: [2, 10, 22, 31, 40, 48], bonus: 1 },
  { mains: [6, 9, 11, 12, 13, 33], bonus: 2 },
  { mains: [14, 15, 16, 17, 19, 21], bonus: 9 },
  { mains: [10, 20, 24, 25, 34, 46], bonus: 6 },
  { mains: [24, 26, 28, 29, 30, 46], bonus: 18 }
];

console.log("🔍 LOTTO 6/49 DRAW VALIDATION REPORT");
console.log("=====================================");

// 1. Number frequency analysis
console.log("\n📊 NUMBER FREQUENCY ANALYSIS:");
console.log("Number | Main Count | Bonus Count | Total Appearances");
console.log("-------|------------|-------------|------------------");

const mainFrequency = {};
const bonusFrequency = {};

sampleDraws.forEach(draw => {
  draw.mains.forEach(num => {
    mainFrequency[num] = (mainFrequency[num] || 0) + 1;
  });
  if (draw.bonus) {
    bonusFrequency[draw.bonus] = (bonusFrequency[draw.bonus] || 0) + 1;
  }
});

// Show top frequencies
const allNumbers = new Set([
  ...Object.keys(mainFrequency).map(Number),
  ...Object.keys(bonusFrequency).map(Number)
]);

Array.from(allNumbers)
  .sort((a, b) => {
    const totalA = (mainFrequency[a] || 0) + (bonusFrequency[a] || 0);
    const totalB = (mainFrequency[b] || 0) + (bonusFrequency[b] || 0);
    return totalB - totalA;
  })
  .forEach(num => {
    const mainCount = mainFrequency[num] || 0;
    const bonusCount = bonusFrequency[num] || 0;
    const total = mainCount + bonusCount;
    console.log(`${num.toString().padEnd(6)} | ${mainCount.toString().padEnd(10)} | ${bonusCount.toString().padEnd(11)} | ${total}`);
  });

// 2. Identify problematic repetitions
console.log("\n🚨 REPETITION ALERTS:");
const problems = [];

Object.entries(mainFrequency).forEach(([num, count]) => {
  const number = parseInt(num);
  if (count >= 3) {
    problems.push(`Number ${number} appears ${count} times in main draws (${((count/sampleDraws.length)*100).toFixed(1)}%)`);
  }
});

Object.entries(bonusFrequency).forEach(([num, count]) => {
  const number = parseInt(num);
  if (count >= 2) {
    problems.push(`Bonus number ${number} appears ${count} times (${((count/sampleDraws.length)*100).toFixed(1)}%)`);
  }
});

if (problems.length > 0) {
  problems.forEach(problem => console.log(`❌ ${problem}`));
} else {
  console.log("✅ No significant repetition issues found");
}

// 3. Number range distribution
console.log("\n📈 RANGE DISTRIBUTION:");
const ranges = {
  "1-10": 0,
  "11-20": 0, 
  "21-30": 0,
  "31-40": 0,
  "41-49": 0
};

sampleDraws.forEach(draw => {
  draw.mains.forEach(num => {
    if (num <= 10) ranges["1-10"]++;
    else if (num <= 20) ranges["11-20"]++;
    else if (num <= 30) ranges["21-30"]++;
    else if (num <= 40) ranges["31-40"]++;
    else ranges["41-49"]++;
  });
});

Object.entries(ranges).forEach(([range, count]) => {
  const percentage = ((count / (sampleDraws.length * 6)) * 100).toFixed(1);
  console.log(`${range.padEnd(7)} | ${count.toString().padEnd(3)} numbers (${percentage}%)`);
});

// 4. Consecutive number analysis
console.log("\n🔗 CONSECUTIVE NUMBERS:");
let consecutivePairs = 0;
sampleDraws.forEach(draw => {
  const sorted = [...draw.mains].sort((a, b) => a - b);
  for (let i = 1; i < sorted.length; i++) {
    if (sorted[i] === sorted[i-1] + 1) {
      consecutivePairs++;
      console.log(`Draw ${sampleDraws.indexOf(draw)+1}: ${sorted[i-1]}-${sorted[i]}`);
    }
  }
});
console.log(`Total consecutive pairs: ${consecutivePairs}`);

// 5. Authenticity scoring
console.log("\n🎯 AUTHENTICITY ASSESSMENT:");
const expectedFrequency = sampleDraws.length * (1/49) * 6; // ~1.47 per number
let authenticityScore = 100;

// Penalty for high-frequency numbers
Object.values(mainFrequency).forEach(count => {
  if (count >= 3) {
    authenticityScore -= (count - expectedFrequency) * 15;
  }
});

// Penalty for range imbalance
const rangeValues = Object.values(ranges);
const avgRangeCount = rangeValues.reduce((a,b) => a+b, 0) / rangeValues.length;
const rangeVariance = rangeValues.reduce((sum, val) => sum + Math.pow(val - avgRangeCount, 2), 0) / rangeValues.length;
authenticityScore -= Math.sqrt(rangeVariance) * 2;

// Penalty for consecutive avoidance (too few)
const expectedConsecutives = sampleDraws.length * 0.5; // Rough estimate
if (consecutivePairs < expectedConsecutives * 0.3) {
  authenticityScore -= 20;
}

authenticityScore = Math.max(0, Math.min(100, Math.round(authenticityScore)));

console.log(`Authenticity Score: ${authenticityScore}/100`);
console.log(authenticityScore >= 80 ? "✅ Likely authentic data" : 
            authenticityScore >= 60 ? "⚠️  Questionable authenticity" : 
            "🚨 Highly suspicious data");

// 6. Summary
console.log("\n📋 SUMMARY:");
console.log(`Total draws analyzed: ${sampleDraws.length}`);
console.log(`Numbers with 3+ appearances: ${Object.values(mainFrequency).filter(c => c >= 3).length}`);
console.log(`Bonus numbers with 2+ appearances: ${Object.values(bonusFrequency).filter(c => c >= 2).length}`);
console.log(`Most frequent number: ${Object.entries(mainFrequency).sort(([,a],[,b]) => b-a)[0]?.[0] || 'None'} (${Object.entries(mainFrequency).sort(([,a],[,b]) => b-a)[0]?.[1] || 0} times)`);