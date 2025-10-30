import tasks from './taskData';
import { Link } from 'react-router-dom';
import React from 'react';

function TaskList () {
    return (
        <div className ="task-container">
            <h1>Task List</h1>
            <ul>
                {tasks.map((task) => (
                    <li key={task.id}>
                        <Link to={`/task/${task.id}`}>{task.title}</Link>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default TaskList;