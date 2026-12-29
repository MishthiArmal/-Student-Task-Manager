import TaskCard from "./TaskCard";

function TaskList({
    tasks,
    deleteTask,
    toggleTask
}) {

    return (

        <div>

            <h2>
                My Tasks
            </h2>


            {tasks.length === 0 ? (

                <p>
                    No tasks available.
                </p>

            ) : (

                tasks.map((task) => (

                    <TaskCard
                        key={task.id}
                        task={task}
                        deleteTask={deleteTask}
                        toggleTask={toggleTask}
                    />

                ))

            )}

        </div>
    );
}

export default TaskList;