function TaskCard({
    task,
    deleteTask,
    toggleTask
}) {

    return (

        <div className="task-card">

            <h3>
                {task.title}
            </h3>


            <p>
                <strong>Subject:</strong>{" "}
                {task.subject}
            </p>


            <p>
                <strong>Priority:</strong>{" "}
                {task.priority}
            </p>


            <p>
                <strong>Description:</strong>{" "}
                {task.description}
            </p>


            <p>
                <strong>Status:</strong>{" "}

                {task.completed
                    ? "Completed ✅"
                    : "Pending ⏳"
                }

            </p>


            <button
                onClick={() => toggleTask(task.id)}
            >

                {task.completed
                    ? "Undo"
                    : "Complete"
                }

            </button>


            <button
                onClick={() => deleteTask(task.id)}
            >
                Delete
            </button>

        </div>
    );
}

export default TaskCard;