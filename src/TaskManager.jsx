import { useState } from "react";
function TaskManager() {
  const [task, setTask] = useState([]);
  const [inputValue, setInputValue] = useState("");
  const handleInputChange = (e) => {
    setInputValue(e.target.value);
  };
  const addInput = () => {
    if (inputValue !== "") {
      setTask((t) => [...t, inputValue]);
      setInputValue("");
    }
  };
  const deleteTask = (indexToRemove) => {
    setTask((prevTasks) =>
      prevTasks.filter((_, index) => index !== indexToRemove),
    );
  };

  return (
    <div className="task-manager">
      <div className="input">
        <input
          className="input-text"
          type="text"
          placeholder="Type Task"
          onChange={handleInputChange}
          value={inputValue}
        ></input>
        <button onClick={addInput}>Add Task</button>
      </div>
      <ul>
        {task.map((task, index) => (
          <li key={index}>
            {task}
            <button onClick={() => deleteTask(index)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
export default TaskManager;
