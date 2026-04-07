import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchTasks } from "./features/tasks/taskSlice";
import Column from "./app/components/Column";
import AddTask from "./app/components/AddTask";

function App() {
  const dispatch = useDispatch();
  const { list, loading, error } = useSelector(s => s.tasks);

  // quick mount/log check
  console.log('App render', { listLength: list?.length, loading, error });

  useEffect(() => {
    dispatch(fetchTasks());
  }, [dispatch]);

  if (loading) return (
    <div className="loading" style={{ padding: 20 }}>
      <div className="spinner" aria-hidden="true"></div>
      <p>Loading...</p>
    </div>
  );

  if (error) return (
    <div className="error" style={{ padding: 20 }}>
      <p>{error}</p>
      <button onClick={() => dispatch(fetchTasks())}>Retry</button>
    </div>
  );

  const TODO = list.filter(t => t.status === "TODO");
  const DONE = list.filter(t => t.status === "DONE");

  return (
    <div style={{ padding: 20 }}>
      <h2>Kanban Board</h2>
      <AddTask />
      <div className="app-columns">
        <Column title="To Do" tasks={TODO} status="TODO" />
        <Column title="Done" tasks={DONE} status="DONE" />
      </div>
    </div>
  );
}

export default App;