import { Link } from "react-router-dom";

function Navbar() {
    return (
        <nav>

            <h1>
                🎓 Student Task Manager
            </h1>

            <p>
                Manage your study tasks easily
            </p>

            <div className="nav-links">

                <Link to="/">
                    🏠 Home
                </Link>

                <Link to="/tasks">
                    📚 Tasks
                </Link>

                <Link to="/about">
                    💗 About
                </Link>

            </div>

        </nav>
    );
}

export default Navbar;