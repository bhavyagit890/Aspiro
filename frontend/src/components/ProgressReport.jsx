function ProgressReport({ quizData }) {

    if (!quizData) {
        return null;
    }

    const { results, score, total } = quizData;

    const percentage = Math.round((score / total) * 100);

    const strongAreas = results
        .filter((result) => result.correct)
        .map((result) => result.topic);

    const weakAreas = results
        .filter((result) => !result.correct)
        .map((result) => result.topic);

    return (
        <div className="mt-8 rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">

            {/* Header */}
            <div className="mb-8">
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-indigo-600">
                    Your Performance
                </p>

                <h2 className="mt-2 text-2xl font-bold text-gray-900">
                    Progress Report
                </h2>

                <p className="mt-2 text-gray-600">
                    Here's what your latest quiz tells us.
                </p>
            </div>

            {/* Score */}
            <div className="rounded-xl bg-slate-50 p-6">

                <div className="flex items-end justify-between">

                    <div>
                        <p className="text-sm text-gray-500">
                            Quiz Accuracy
                        </p>

                        <p className="mt-1 text-4xl font-bold text-gray-900">
                            {percentage}%
                        </p>
                    </div>

                    <p className="text-sm text-gray-500">
                        {score} / {total} correct
                    </p>

                </div>

                <div className="mt-5 h-3 overflow-hidden rounded-full bg-gray-200">
                    <div
                        className="h-full rounded-full bg-indigo-600"
                        style={{ width: `${percentage}%` }}
                    />
                </div>

            </div>

            {/* Strengths and Weaknesses */}
            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">

                {/* Strong Areas */}
                <div className="rounded-xl border border-green-100 bg-green-50 p-6">

                    <h3 className="text-lg font-semibold text-green-800">
                        ✓ Strong Areas
                    </h3>

                    {strongAreas.length > 0 ? (
                        <ul className="mt-4 space-y-2">
                            {strongAreas.map((topic, index) => (
                                <li
                                    key={`${topic}-${index}`}
                                    className="text-green-700"
                                >
                                    ✓ {topic}
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <p className="mt-3 text-green-700">
                            Keep practicing to build your strengths.
                        </p>
                    )}

                </div>

                {/* Weak Areas */}
                <div className="rounded-xl border border-orange-100 bg-orange-50 p-6">

                    <h3 className="text-lg font-semibold text-orange-800">
                        ⚠ Needs Improvement
                    </h3>

                    {weakAreas.length > 0 ? (
                        <ul className="mt-4 space-y-2">
                            {weakAreas.map((topic, index) => (
                                <li
                                    key={`${topic}-${index}`}
                                    className="text-orange-700"
                                >
                                    ⚠ {topic}
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <p className="mt-3 text-orange-700">
                            Great job! No weak areas detected.
                        </p>
                    )}

                </div>

            </div>

            {/* Recommendation */}
            <div className="mt-6 rounded-xl bg-indigo-50 p-6">

                <h3 className="text-lg font-semibold text-indigo-900">
                    💡 Recommended Next Step
                </h3>

                {weakAreas.length > 0 ? (
                    <p className="mt-2 text-indigo-700">
                        Spend some time practicing{" "}
                        <strong>{weakAreas.join(", ")}</strong>{" "}
                        before moving to the next topic.
                    </p>
                ) : (
                    <p className="mt-2 text-indigo-700">
                        You're doing well! Try a more challenging quiz next.
                    </p>
                )}

            </div>

        </div>
    );
}

export default ProgressReport;