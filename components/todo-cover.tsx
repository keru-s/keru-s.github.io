import { Check } from "lucide-react";
import "./todo-cover.css";

export function TodoCover() {
  return (
    <span className="todo-cover" aria-hidden="true">
      <img className="todo-water" src="/images/projects/todo-water.jpg" alt="" loading="lazy" fetchPriority="low" />
      <span className="todo-brand">
        <img src="/images/projects/todo-icon.webp" width="128" height="128" alt="" loading="lazy" />
        ToDo Block
      </span>
      <span className="todo-stack">
        {["筹备摄影展", "选出 12 张作品", "安排展览顺序", "核对冲印样张"].map(task => (
          <span className="todo-task" key={task}><Check size={16} strokeWidth={3} />{task}</span>
        ))}
      </span>
    </span>
  );
}
