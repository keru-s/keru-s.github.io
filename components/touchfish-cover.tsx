import { Command, Play } from "lucide-react";
import "./touchfish-cover.css";

export function TouchFishCover() {
  return (
    <span className="keypad-cover" aria-hidden="true">
      <span className="keypad-case">
        <span className="keypad-bed">
          <span className="keycap"><span>F13</span></span>
          <span className="keycap"><span>F14</span></span>
          <span className="keypad-dial"><span /></span>
          <span className="keycap"><span><Command />C</span></span>
          <span className="keycap"><span><Command />V</span></span>
          <span className="keycap keycap-play"><span><Play fill="currentColor" /></span></span>
        </span>
      </span>
    </span>
  );
}
