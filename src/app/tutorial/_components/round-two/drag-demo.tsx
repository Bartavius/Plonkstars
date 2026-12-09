import { FaArrowLeft, FaArrowRight, FaHandPaper, FaHandRock } from "react-icons/fa";

import "./drag-demo.css";

// Looping hint: a hand grabs, slides right, lets go, and fades out. Arrows on both
// sides show the drag works either way.
function DragDemo() {
  return (
    <div className="drag-demo" aria-hidden="true">
      <FaArrowLeft className="drag-demo-arrow drag-demo-arrow-left" />
      <div className="drag-demo-track">
        <div className="drag-demo-hand">
          <FaHandPaper className="drag-demo-hand-open" />
          <FaHandRock className="drag-demo-hand-grab" />
        </div>
      </div>
      <FaArrowRight className="drag-demo-arrow drag-demo-arrow-right" />
    </div>
  );
}

export { DragDemo };
