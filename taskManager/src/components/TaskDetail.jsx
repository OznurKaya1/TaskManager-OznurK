import React from 'react';
import tasks from './taskData';
import { useParams, Link } from 'react-router-dom';

function TaskDetail() {
    const { id } = useParams();
    const task = tasks.find(t => t.id === id);

    if (!task) {
        return (
            <div>
                <p>Task not found.</p>;
                <Link to="/">Back to Task List</Link>
            </div>
        );
    }

    return (
        <div>
            <h2>
                {task.title}
            </h2>
            <p>
                {task.description}
            </p>
            <Link to="/">Back to Task List</Link>
        </div>
    );
}

export default TaskDetail;