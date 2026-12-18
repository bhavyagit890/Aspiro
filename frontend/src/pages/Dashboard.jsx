import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import QuizCard from "../components/QuizCard";
import ProgressReport from "../components/ProgressReport";

function Dashboard() {
    const [quizData, setQuizData] = useState(null);
    const [apiRoadmaps, setApiRoadmaps] = useState([]);
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchDashboardData = async () => {
            const token = localStorage.getItem("accessToken");

            try {
                // 1. Fetch logged-in user from protected /api/me/ endpoint
                const userRes = await fetch("http://127.0.0.1:8000/api/me/", {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                });

                if (userRes.status === 401) {
                    localStorage.removeItem("accessToken");
                    localStorage.removeItem("refreshToken");
                    navigate("/login", { replace: true });
                    return;
                }

                if (userRes.ok) {
                    const userData = await userRes.json();
                    setUser(userData);
                }

                // 2. Fetch roadmaps
                const response = await fetch(
                    "http://127.0.0.1:8000/api/roadmaps/"
                );

                if (!response.ok) {
                    throw new Error("Failed to fetch roadmaps");
                }

                const data = await response.json();
                setApiRoadmaps(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchDashboardData();
    }, [navigate]);

    // Get user's selected career goal
    const savedGoal = JSON.parse(
        localStorage.getItem("careerGoal")
    );

    const role = savedGoal?.role || "Full Stack Developer";
    const target = savedGoal?.target || "General Internship";

    // Role-based roadmaps
    const roadmaps = {
        "Frontend Developer": [
            {
                title: "HTML & CSS",
                description:
                    "Build strong foundations in web development.",
                status: "Completed"
            },
            {
                title: "JavaScript",
                description:
                    "Master the language behind modern web applications.",
                status: "In Progress"
            },
            {
                title: "React",
                description:
                    "Build interactive applications with React.",
                status: "Locked"
            }
        ],

        "Backend Developer": [
            {
                title: "Python",
                description:
                    "Build your programming foundation with Python.",
                status: "Completed"
            },
            {
                title: "SQL & PostgreSQL",
                description:
                    "Learn databases and data management.",
                status: "In Progress"
            },
            {
                title: "Django",
                description:
                    "Build powerful backend APIs with Django.",
                status: "Locked"
            }
        ],

        "Full Stack Developer": [
            {
                title: "DSA",
                description:
                    "Build your problem-solving foundation.",
                status: "Completed"
            },
            {
                title: "React",
                description:
                    "Build interactive frontend applications.",
                status: "In Progress"
            },
            {
                title: "Backend",
                description:
                    "Learn Python, Django and databases.",
                status: "Locked"
            }
        ],

        "AI/ML Developer": [
            {
                title: "Python",
                description:
                    "Build your programming foundation.",
                status: "Completed"
            },
            {
                title: "Machine Learning",
                description:
                    "Learn the fundamentals of machine learning.",
                status: "In Progress"
            },
            {
                title: "AI Projects",
                description:
                    "Apply your knowledge through practical projects.",
                status: "Locked"
            }
        ]
    };

    // Select roadmap according to user's role
    const roadmap =
        roadmaps[role] ||
        roadmaps["Full Stack Developer"];

    return (
        <main className="min-h-screen bg-slate-50 px-6 py-12 md:px-12">

            <div className="mx-auto max-w-6xl">

                {/* Welcome */}
                <div className="mb-10">

                    <p className="text-sm font-semibold uppercase tracking-[0.2em] text-indigo-600">
                        Your Dashboard
                    </p>

                  <h1 className="mt-2 text-4xl font-bold text-gray-900 md:text-5xl">
    Welcome back{user ? `, ${user.username}` : ""}! 👋
</h1>

                    <p className="mt-3 text-lg text-gray-600">
                        Keep building toward your career goals.
                    </p>

                </div>

                {/* Career Goal */}
                <div className="mb-8 rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">

                    <p className="text-sm font-medium text-gray-500">
                        Your Career Goal
                    </p>

                    <h2 className="mt-2 text-2xl font-bold text-gray-900">
                        {role}
                    </h2>

                    <p className="mt-2 text-gray-600">
                        Preparing for {target}
                    </p>

                </div>

                {/* Stats */}
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">

                    {/* Overall Progress */}
                    <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">

                        <p className="text-sm font-medium text-gray-500">
                            Overall Progress
                        </p>

                        <div className="mt-4 flex items-end justify-between">

                            <span className="text-4xl font-bold text-gray-900">
                                68%
                            </span>

                            <span className="text-sm text-gray-500">
                                24 / 35 topics
                            </span>

                        </div>

                        <div className="mt-5 h-3 overflow-hidden rounded-full bg-gray-200">

                            <div className="h-full w-[68%] rounded-full bg-indigo-600" />

                        </div>

                    </div>

                    {/* Streak */}
                    <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">

                        <p className="text-sm font-medium text-gray-500">
                            Current Streak
                        </p>

                        <h2 className="mt-4 text-4xl font-bold text-gray-900">
                            🔥 7 days
                        </h2>

                        <p className="mt-2 text-gray-600">
                            Keep going! You're building a great habit.
                        </p>

                    </div>

                </div>

                {/* Motivation */}
                <div className="mt-8 rounded-2xl bg-indigo-600 p-8 text-white shadow-lg">

                    <p className="text-sm font-semibold uppercase tracking-[0.2em] text-indigo-200">
                        Today's Motivation
                    </p>

                    <blockquote className="mt-4 text-2xl font-semibold leading-relaxed md:text-3xl">
                        "Small progress is still progress. Keep showing up."
                    </blockquote>

                    <p className="mt-4 text-indigo-200">
                        — Aspiro
                    </p>

                </div>

{/* Roadmaps fetched from Django */}
<div className="mt-8 rounded-xl bg-white p-6 shadow-sm">

    <h2 className="text-xl font-bold">
        Roadmaps received from Django
    </h2>

    {loading && <p>Loading roadmaps...</p>}

    {error && (
        <p className="text-red-500">{error}</p>
    )}

    {!loading && !error && apiRoadmaps.map((item) => (
        <div key={item.id} className="mt-4 border-b p-3">
            <h3 className="font-semibold">{item.title}</h3>
            <p>{item.duration}</p>
        </div>
    ))}

</div> 

                {/* Learning Roadmap */}
                <div className="mt-8">

                    <div className="mb-5">

                        <h2 className="text-2xl font-bold text-gray-900">
                            Your Learning Roadmap
                        </h2>

                        <p className="mt-1 text-gray-600">
                            Continue your {role} preparation journey.
                        </p>

                    </div>

                    <div className="grid grid-cols-1 gap-6 md:grid-cols-3">

                        {roadmap.map((item) => (

                            <div
                                key={item.title}
                                className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                            >

                                <h3 className="text-xl font-semibold text-gray-900">
                                    {item.title}
                                </h3>

                                <p className="mt-2 text-gray-600">
                                    {item.description}
                                </p>

                                <span
                                    className={`mt-5 inline-flex rounded-full px-4 py-2 text-sm font-medium ${
                                        item.status === "Completed"
                                            ? "bg-green-100 text-green-700"
                                            : item.status === "In Progress"
                                            ? "bg-blue-100 text-blue-700"
                                            : "bg-gray-100 text-gray-600"
                                    }`}
                                >

                                    {item.status === "Completed" && "✓ "}
                                    {item.status === "In Progress" && "● "}
                                    {item.status === "Locked" && "🔒 "}

                                    {item.status}

                                </span>

                            </div>

                        ))}

                    </div>

                </div>

                {/* Quiz */}
                <div className="mt-8">

                    <QuizCard
                        onQuizComplete={setQuizData}
                    />

                </div>

                {/* Progress Report */}
                <ProgressReport
                    quizData={quizData}
                />

            </div>

        </main>
    );
}

export default Dashboard;