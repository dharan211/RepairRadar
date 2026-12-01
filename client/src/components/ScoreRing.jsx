export default function ScoreRing({ score = 0 }) {
  const color = score >= 65 ? "#b8f36b" : score >= 45 ? "#f4c76b" : "#ff8978";
  return <div className="score-ring" style={{ "--score": `${score * 3.6}deg`, "--score-color": color }}><div><strong>{score}</strong><span>/ 100</span></div></div>;
}
