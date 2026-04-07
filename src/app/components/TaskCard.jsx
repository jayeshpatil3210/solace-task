import { useDrag, useDrop } from "react-dnd";
import { useState, useRef } from "react";
import { useDispatch } from "react-redux";
import { updateTask, deleteTask, reorderTask } from "../../features/tasks/taskSlice";

export default function TaskCard({ task, index }) {
  const [editing, setEditing] = useState(false);
  const [value, setValue] = useState(task.title);
  const inputRef = useRef(null);
  const dispatch = useDispatch();

  const ref = useRef(null);

  const [{ isDragging }, drag] = useDrag(() => ({
    type: "TASK",
    item: { id: task.id, index, status: task.status },
    collect: (monitor) => ({ isDragging: monitor.isDragging() })
  }));

  const [, drop] = useDrop(() => ({
    accept: "TASK",
    hover: (item) => {
      if (item.id === task.id) return;
      if (item.status !== task.status) return;
      // reorder within same column
      dispatch(reorderTask({ status: task.status, from: item.index, to: index }));
      // update dragged item's index to avoid repeated swaps
      item.index = index;
    }
  }), [task, index]);

  drag(drop(ref));

  const startEdit = () => {
    setValue(task.title);
    setEditing(true);
    // focus after render
    setTimeout(() => inputRef.current?.focus(), 0);
  };

  const handleSave = () => {
    const trimmed = value.trim();
    if (!trimmed) return;
    dispatch(updateTask({ id: task.id, title: trimmed }));
    setEditing(false);
  };

  const handleCancel = () => {
    setValue(task.title);
    setEditing(false);
  };

  const handleDelete = () => {
    if (!window.confirm("Delete this task?")) return;
    dispatch(deleteTask(task.id));
  };

  return (
    <div ref={ref} className="task-card" style={{ opacity: isDragging ? 0.5 : 1 }}>
      {editing ? (
        <div>
          <input
            ref={inputRef}
            className="task-card__input"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleSave();
              if (e.key === "Escape") handleCancel();
            }}
          />
          <div className="task-card__actions">
            <button className="task-card__btn" onClick={handleSave}>Save</button>
            <button className="task-card__btn task-card__btn--muted" onClick={handleCancel}>Cancel</button>
          </div>
        </div>
      ) : (
        <div>
          <div className="task-card__title">{task.title}</div>
          <div className="task-card__actions">
            <button className="task-card__btn" onClick={startEdit}>Edit</button>
            <button className="task-card__btn task-card__btn--danger" onClick={handleDelete}>Delete</button>
          </div>
        </div>
      )}
    </div>
  );
}