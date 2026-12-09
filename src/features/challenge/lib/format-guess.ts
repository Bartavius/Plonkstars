export function formatDistance(distance?: number) {
  if (distance === undefined) {
    return "N/A";
  }
  const m = Math.round(distance * 1000);
  const km = Math.round(m / 10) / 100;
  const num = km > 1 ? km : m;
  const unit = km > 1 ? "km" : "m";
  return `${num}${unit}`;
}

export function formatTime(time?: number) {
  if (time === undefined) {
    return "Timed Out";
  }
  const minutes = Math.floor(time / 60);
  const seconds = Math.round(time % 60);
  return minutes > 0
    ? `${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`
    : `${seconds}s`;
}
