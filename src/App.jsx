import { useState } from "react";
import { Routes, Route } from "react-router-dom";

import "./App.css";
 import Navbar from "./components/navbar";
import WelcomePage from "./components/welcomepage";
import TaskForm from "./components/Taskform";
import TaskList from "./components/Tasklist";
import About from "./components/About";

function App() {
    const [tasks, setTasks] = useState([]);

    function addTask(task) {
        const newTask = {
            ...task,
            id: Date.now(),
            completed: false
        };

        setTasks([...tasks, newTask]);
    }

    function deleteTask(id) {
        setTasks(tasks.filter((task) => task.id !== id));
    }

    function toggleTask(id) {
        setTasks(
            tasks.map((task) =>
                task.id === id
                    ? {
                        ...task,
                        completed: !task.completed
                    }
                    : task
            )
        );
    }

    return (
        <Routes>

            <Route
                path="/"
                element={<WelcomePage />}
            />

            <Route
                path="/tasks"
                element={
                    <>
                        <Navbar />

                        <TaskForm addTask={addTask} />

                        <TaskList
                            tasks={tasks}
                            deleteTask={deleteTask}
                            toggleTask={toggleTask}
                        />
                    </>
                }
            />

            <Route
                path="/about"
                element={<About />}
            />

        </Routes>
    );
}

export default App;