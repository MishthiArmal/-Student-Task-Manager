import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function WelcomePage({ openTaskManager }) {
    const navigate = useNavigate();

    const [scene, setScene] = useState(1);


    // Change scene every 3.5 seconds
    useEffect(() => {

        if (scene < 4) {

            const timer = setTimeout(() => {

                setScene((previousScene) => previousScene + 1);

            }, 3500);


            return () => clearTimeout(timer);
        }

    }, [scene]);


    return (

        <div className="welcome-page">

            <div className="story-container">


                {/* ==============================
                    CHARACTER
                ============================== */}

                <div className={`character-area scene-${scene}`}>


                    {/* Scene 1 - Sleeping */}

                    {scene === 1 && (

                        <img
                            src="/sleeping.png"
                            alt="Student sleeping"
                            className="story-character"
                        />

                    )}


                    {/* Scene 2 - Awake */}

                    {scene === 2 && (

                        <img
                            src="/awake.png"
                            alt="Student awake"
                            className="story-character"
                        />

                    )}


                    {/* Scene 3 - Thinking */}

                    {scene === 3 && (

                        <img
                            src="/thinking.png"
                            alt="Student thinking"
                            className="story-character"
                        />

                    )}


                    {/* Scene 4 - Thinking / Idea */}

                    {scene === 4 && (

                        <img
                            src="/thinking.png"
                            alt="Student thinking"
                            className="story-character"
                        />

                    )}

                </div>


                {/* ==============================
                    STORY
                ============================== */}

                <div className="story-content">


                    {/* SCENE 1 */}

                    {scene === 1 && (

                        <div className="story-message">

                            <div className="sleeping-z">
                                Zzz... Zzz... 😴
                            </div>


                            <h1>
                                Just a little nap...
                            </h1>


                            <p>
                                Everything can wait for a while.
                            </p>

                        </div>

                    )}


                    {/* SCENE 2 */}

                    {scene === 2 && (

                        <div className="story-message">

                            <h1>
                                Oh my God! 😳
                            </h1>


                            <p>
                                I have so many tasks to do!
                            </p>

                        </div>

                    )}


                    {/* SCENE 3 */}

                    {scene === 3 && (

                        <div className="story-message">

                            <div className="thought-bubble">

                                💭

                                <span>
                                    Which task should I
                                    start with?
                                </span>

                            </div>


                            <h1>
                                Hmm... 🤔
                            </h1>


                            <p>
                                Which task is the most important?
                            </p>

                        </div>

                    )}


                    {/* SCENE 4 */}

                    {scene === 4 && (

                        <div className="story-message">

                            <div className="idea-text">
                                💡 I know!
                            </div>


                            <h1>
                                Let's organize everything!
                            </h1>


                            <p>
                                I'll add my tasks to the{" "}

                                <strong>
                                    Student Task Manager.
                                </strong>

                            </p>

<button
    className="start-button"
    onClick={() => navigate("/tasks")}
>
    Open Student Task Manager →
</button>
                        </div>

                    )}

                </div>

            </div>

        </div>
    );
}

export default WelcomePage;