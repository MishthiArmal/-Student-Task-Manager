import { useFormik } from "formik";

function TaskForm({ addTask }) {

    const formik = useFormik({

        initialValues: {
            title: "",
            subject: "",
            priority: "Medium",
            description: ""
        },

        onSubmit: (values) => {

            addTask(values);

            formik.resetForm();
        }

    });


    return (

        <form onSubmit={formik.handleSubmit}>

            <h2>
                Add New Task
            </h2>


            <input
                type="text"
                name="title"
                placeholder="Task Name"
                value={formik.values.title}
                onChange={formik.handleChange}
            />


            <br />
            <br />


            <input
                type="text"
                name="subject"
                placeholder="Subject"
                value={formik.values.subject}
                onChange={formik.handleChange}
            />


            <br />
            <br />


            <select
                name="priority"
                value={formik.values.priority}
                onChange={formik.handleChange}
            >

                <option value="Low">
                    Low
                </option>

                <option value="Medium">
                    Medium
                </option>

                <option value="High">
                    High
                </option>

            </select>


            <br />
            <br />


            <textarea
                name="description"
                placeholder="Description"
                value={formik.values.description}
                onChange={formik.handleChange}
            />


            <br />
            <br />


            <button type="submit">
                Add Task
            </button>

        </form>
    );
}

export default TaskForm;