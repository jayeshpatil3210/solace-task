import { useDrop } from "react-dnd";
import { useDispatch } from "react-redux";
import { moveTask } from "../../features/tasks/taskSlice";
import TaskCard from "./TaskCard";

export default function Column({ title, tasks, status }) {
  const dispatch = useDispatch();

  const [{ isOver }, drop] = useDrop(() => ({
    accept: "TASK",
    drop: (item) => {
      dispatch(moveTask({ id: item.id, status }));
      return { id: item.id, status };
    },
    collect: (monitor) => ({ isOver: monitor.isOver() })
  }));

  return (
    <div ref={drop} className="app-column">
      <h3>{title}</h3>
      {tasks.map((t, i) => <TaskCard key={t.id} task={t} index={i} />)}
    </div>
  );
}