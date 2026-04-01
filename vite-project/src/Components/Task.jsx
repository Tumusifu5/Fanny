import { Fragment } from "react/jsx-runtime";
import React,{useState,useEffect} from "react";

export default function Task(){
    const [taskInput, setTaskInput] = useState();
    const [task, setTask] = useState([]);
  function handleAdd() {
    const newAdded = {
        id:Date.now(),
        name:taskInput
    }
    setTask(...task,newAdded)
  }
    function handleDelete(){

    }
    return(
        <Fragment>
            <div className="container">
       <h1 className="title">Adding Tasks</h1>
       <input type="text"
        name="Task" id="task"
        onChange={(e) => setTaskInput(e.target.value)} />
       <button onClick={handleAdd}>Add Task</button>
        <ul>
{task.map((tasks) => (
    <li key={index}>{tasks.name}
    <button onClick={handleDelete}>Delete</button>
    </li>
))}
        </ul>
       </div>
        </Fragment>
    )
}