import { formatDistance, formatTime } from "@/features/challenge/lib/format-guess";

import "./summary.css";
interface ScoreBoxProps {
  data: { score: number; distance?: number; time?: number };
}

function ScoreBox({ data }: ScoreBoxProps) {
  return (
    <div className="summary-score-box">
      <div className="summary-score-text">{data.score}</div>
      <div className="summary-other-stats">{formatDistance(data.distance)}</div>
      <div className="summary-other-stats">{formatTime(data.time)}</div>
    </div>
  );
}

export { ScoreBox };
