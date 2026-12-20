import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { apiFetch } from "../utils/api";
import QuizCard from "../components/QuizCard";
import ProgressReport from "../components/ProgressReport";

function Dashboard() {
    const [quizData, setQuizData] = useState(null);
    const [apiRoadmaps, setApiRoadmaps] = useState([]);
    const [summary, setSummary] = useState(null);
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchDashboardData = async () => {
            try {
                const [userData, roadmapsData, summaryData] = await Promise.all([
                    apiFetch("/me/"),
                    apiFetch("/roadmaps/"),
                    apiFetch("/roadmaps/dashboard/"),
                ]);

                setUser(userData);
                setApiRoadmaps(roadmapsData);
                setSummary(summaryData);
            } catch (err) {
                if (err.status === 401) {
                    localStorage.removeItem("accessToken");
                    localStorage.removeItem("refreshToken");
                    navigate("/login", { replace: true });
                    return;
                }
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchDashboardData();
    }, [navigate]);

    const hasEnrollment = summary?.has_enrollment;
    const careerGoal = summary?.career_goal;
    const completedTopics = summary?.overall_progress?.completed_topics ?? 0;
    const totalTopics = summary?.overall_progress?.total_topics ?? 0;
    const percentage = summary?.overall_progress?.percentage ?? 0;
    const streakDays = summary?.streak_days ?? 0;
    const topics = summary?.topics ?? [];

    const formatStatus = (status) => {
        if (status === "completed") return "Completed";
        if (status === "in_progress") return "In Progress";
        return "Not Started";
    };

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

                {error && (
                    <div className="mb-8 rounded-2xl border border-red-200 bg-red-50 p-4 text-red-700">
                        {error}
                    </div>
                )}

                {/* Career Goal */}
                <div className="mb-8 rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
                    <p className="text-sm font-medium text-gray-500">
                        Your Career Goal
                    </p>

                    {loading ? (
                        <p className="mt-2 text-gray-500">Loading goal...</p>
                    ) : hasEnrollment && careerGoal ? (
                        <>
                            <h2 className="mt-2 text-2xl font-bold text-gray-900">
                                {careerGoal.career_path} — {careerGoal.tech_stack}
                            </h2>

                            <p className="mt-2 text-gray-600">
                                {careerGoal.roadmap_title} · Level:{" "}
                                <span className="capitalize font-medium">
                                    {careerGoal.preparation_level}
                                </span>
                            </p>
                        </>
                    ) : (
                        <>
                            <h2 className="mt-2 text-2xl font-bold text-gray-900">
                                No active roadmap yet
                            </h2>
                            <p className="mt-2 text-gray-600">
                                Enroll in a roadmap to start tracking your career goal and progress.
                            </p>
                        </>
                    )}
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
                                {loading ? "..." : `${percentage}%`}
                            </span>

                            <span className="text-sm text-gray-500">
                                {completedTopics} / {totalTopics} topics
                            </span>
                        </div>

                        <div className="mt-5 h-3 overflow-hidden rounded-full bg-gray-200">
                            <div
                                className="h-full rounded-full bg-indigo-600 transition-all duration-300"
                                style={{ width: `${percentage}%` }}
                            />
                        </div>
                    </div>

                    {/* Streak */}
                    <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
                        <p className="text-sm font-medium text-gray-500">
                            Current Streak
                        </p>

                        <h2 className="mt-4 text-4xl font-bold text-gray-900">
                            🔥 {loading ? "..." : `${streakDays} ${streakDays === 1 ? "day" : "days"}`}
                        </h2>

                        <p className="mt-2 text-gray-600">
                            {streakDays > 0
                                ? "Keep going! You're building a great habit."
                                : "Complete a topic today to start your streak."}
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

                    <p className="mt-4 text-indigo-200">— Aspiro</p>
                </div>

                {/* Learning Roadmap */}
                <div className="mt-8">
                    <div className="mb-5">
                        <h2 className="text-2xl font-bold text-gray-900">
                            Your Learning Roadmap
                        </h2>

                        <p className="mt-1 text-gray-600">
                            {hasEnrollment && careerGoal
                                ? `Continue your ${careerGoal.roadmap_title} journey.`
                                : "Topics will appear here once you enroll in a roadmap."}
                        </p>
                    </div>

                    {loading ? (
                        <p className="text-gray-500">Loading topics...</p>
                    ) : topics.length === 0 ? (
                        <div className="rounded-2xl border border-gray-200 bg-white p-6 text-gray-600 shadow-sm">
                            No topics found for your active enrollment.
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                            {topics.map((item) => (
                                <div
                                    key={item.roadmap_topic_id}
                                    className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                                >
                                    <p className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
                                        Step {item.sequence} · {item.difficulty}
                                    </p>

                                    <h3 className="mt-2 text-xl font-semibold text-gray-900">
                                        {item.title}
                                    </h3>

                                    <p className="mt-2 text-gray-600">
                                        {item.description || "Master this topic to move forward."}
                                    </p>

                                    <span
                                        className={`mt-5 inline-flex rounded-full px-4 py-2 text-sm font-medium ${
                                            item.status === "completed"
                                                ? "bg-green-100 text-green-700"
                                                : item.status === "in_progress"
                                                ? "bg-blue-100 text-blue-700"
                                                : "bg-gray-100 text-gray-600"
                                        }`}
                                    >
                                        {item.status === "completed" && "✓ "}
                                        {item.status === "in_progress" && "● "}
                                        {formatStatus(item.status)}
                                    </span>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Roadmaps fetched from Django */}
                <div className="mt-8 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
                    <h2 className="text-xl font-bold text-gray-900">
                        Available Roadmaps
                    </h2>

                    {loading && <p className="mt-2 text-gray-500">Loading roadmaps...</p>}

                    {!loading && !error && apiRoadmaps.length === 0 && (
                        <p className="mt-2 text-gray-500">No roadmaps available yet.</p>
                    )}

                    {!loading &&
                        !error &&
                        apiRoadmaps.map((item) => (
                            <div key={item.id} className="mt-4 border-b border-gray-100 pb-3 last:border-b-0">
                                <h3 className="font-semibold text-gray-900">{item.title}</h3>
                                <p className="text-sm text-gray-600">{item.description}</p>
                            </div>
                        ))}
                </div>

                {/* Quiz */}
                <div className="mt-8">
                    <QuizCard onQuizComplete={setQuizData} />
                </div>

                {/* Progress Report */}
                <ProgressReport quizData={quizData} />
            </div>
        </main>
    );
}

export default Dashboard;