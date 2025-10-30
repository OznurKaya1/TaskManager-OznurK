import { Routes, Route, Link} from 'react-router';
import TaskList from "./components/TaskList";
import TaskDetail from "./components/TaskDetail";
import './App.css'

function App() {
    return (
        <div>
            <Routes>
                <Route path="/" element={<TaskList/>} />
                <Route path="/task/:id" element={<TaskDetail/>} />
            </Routes>
        </div>
    );
}

export default App