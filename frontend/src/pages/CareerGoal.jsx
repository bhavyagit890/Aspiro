import { useState } from "react";
import { useNavigate } from "react-router";

function CareerGoal() {
    const navigate = useNavigate();

    const [role, setRole] = useState("");
    const [target, setTarget] = useState("");

    const roles = [
        "Frontend Developer",
        "Backend Developer",
        "Full Stack Developer",
        "AI/ML Developer"
    ];

    const targets = [
        "General Internship",
        "Product Company",
        "Service Company",
        "Specific Company"
    ];

    function handleContinue() {
    if (!role || !target) {
        return;
    }

    const careerGoal = {
        role: role,
        target: target
    };

    localStorage.setItem(
        "careerGoal",
        JSON.stringify(careerGoal)
    );

    navigate("/dashboard");
}
    return (
        <main className="min-h-screen bg-slate-50 px-6 py-12 md:px-12">

            <div className="mx-auto max-w-3xl">

                {/* Header */}
                <div className="text-center">

                    <p className="text-sm font-semibold uppercase tracking-[0.2em] text-indigo-600">
                        Personalize Your Journey
                    </p>

                    <h1 className="mt-3 text-4xl font-bold text-gray-900 md:text-5xl">
                        Choose your career goal
                    </h1>

                    <p className="mx-auto mt-4 max-w-2xl text-lg leading-8 text-gray-600">
                        Tell Aspiro what you're preparing for so we can
                        create a learning path that fits your goal.
                    </p>

                </div>

                {/* Role Selection */}
                <div className="mt-12 rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">

                    <h2 className="text-xl font-bold text-gray-900">
                        1. Choose your target role
                    </h2>

                    <p className="mt-2 text-gray-600">
                        What kind of developer do you want to become?
                    </p>

                    <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">

                        {roles.map((item) => (
                            <button
                                key={item}
                                onClick={() => setRole(item)}
                                className={`rounded-xl border p-5 text-left transition ${
                                    role === item
                                        ? "border-indigo-600 bg-indigo-50"
                                        : "border-gray-200 bg-white hover:border-indigo-400 hover:bg-indigo-50"
                                }`}
                            >
                                <h3 className="font-semibold text-gray-900">
                                    {item}
                                </h3>

                                <p className="mt-1 text-sm text-gray-500">
                                    {role === item
                                        ? "Selected ✓"
                                        : "Select this role"}
                                </p>
                            </button>
                        ))}

                    </div>

                </div>

                {/* Target Selection */}
                <div className="mt-6 rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">

                    <h2 className="text-xl font-bold text-gray-900">
                        2. Choose your target
                    </h2>

                    <p className="mt-2 text-gray-600">
                        What type of opportunity are you preparing for?
                    </p>

                    <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">

                        {targets.map((item) => (
                            <button
                                key={item}
                                onClick={() => setTarget(item)}
                                className={`rounded-xl border p-5 text-left transition ${
                                    target === item
                                        ? "border-indigo-600 bg-indigo-50"
                                        : "border-gray-200 bg-white hover:border-indigo-400 hover:bg-indigo-50"
                                }`}
                            >
                                <h3 className="font-semibold text-gray-900">
                                    {item}
                                </h3>

                                <p className="mt-1 text-sm text-gray-500">
                                    {target === item
                                        ? "Selected ✓"
                                        : "Select this target"}
                                </p>
                            </button>
                        ))}

                    </div>

                </div>

                {/* Continue */}
                <div className="mt-8 text-center">

                    <button
                        onClick={handleContinue}
                        disabled={!role || !target}
                        className="rounded-lg bg-indigo-600 px-8 py-3 font-medium text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        Continue to Dashboard →
                    </button>

                    {(!role || !target) && (
                        <p className="mt-3 text-sm text-gray-500">
                            Select a role and target to continue.
                        </p>
                    )}

                </div>

            </div>

        </main>
    );
}

export default CareerGoal;