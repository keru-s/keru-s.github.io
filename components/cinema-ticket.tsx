import { Play } from "lucide-react";
import "./cinema-ticket.css";

export function CinemaTicket() {
  return (
    <span className="cinema" aria-hidden="true">
      <span className="ticket">
        <span className="ticket-face">
          <span><Play size={14} fill="currentColor" />Home Cinema</span>
          <strong>片到家</strong>
          <small>QQ 发片名，电影进片库。</small>
          <svg className="orbit" viewBox="0 0 180 160" fill="none" stroke="currentColor">
            <g transform="rotate(-30 90 80)">
              {Array.from({length: 16}, (_, i) => <ellipse key={i} cx="90" cy="80" rx={50 + i * 3} ry={50 - i * 2.5} strokeWidth=".9" />)}
              <circle cx="164" cy="80" r="10" fill="#f45126" stroke="none" />
            </g>
            <path d="M48 14v12m-6-6h12M150 126v10m-5-5h10M14 58h4m-2-2v4" strokeWidth="2"/>
          </svg>
        </span>
        <span className="ticket-stub">ADMIT 1<i />01:00</span>
      </span>
    </span>
  );
}
