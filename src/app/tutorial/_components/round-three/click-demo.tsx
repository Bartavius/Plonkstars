import { FaHandPointer } from "react-icons/fa";

import "./click-demo.css";

// Looping hint: a pointer moves onto a street view style forward arrow and clicks it.
// The arrow is drawn here rather than screenshotted from Google's UI.
function ClickDemo() {
  return (
    <div className="click-demo" aria-hidden="true">
      <div className="click-demo-road" />
      <div className="click-demo-arrow">
        <svg viewBox="0 0 80 44">
          <path d="M4 34 L40 6 L76 34 L64 42 L40 24 L16 42 Z" />
        </svg>
        <span className="click-demo-ripple" />
      </div>
      <FaHandPointer className="click-demo-hand" />
    </div>
  );
}

export { ClickDemo };
