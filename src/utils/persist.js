import { useState } from "react";
import { useDispatch } from "react-redux";
import { addTask } from "../features/tasks/taskSlice";

export default function AddTask() {
  const [text, setText] = useState("");
  const dispatch = useDispatch();

  const handleAdd = () => {
    if (!text.trim()) return;
    dispatch(addTask(text));
    setText("");
  };

  return (
    <div style={{ marginBottom: 20 }}>
      <input
        value={text}
        onChange={e => setText(e.target.value)}
        placeholder="Add something..."
      />
      <button onClick={handleAdd}>Add</button>
    </div>
  );
}