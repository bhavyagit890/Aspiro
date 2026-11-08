import { useState } from "react";

function QuizCard({ onQuizComplete }) {
    const questions = [
        {
            topic: "React",
            question: "Which React hook is used to manage component state?",
            options: ["useEffect", "useState", "useMemo", "useRef"],
            answer: "useState"
        },
        {
            topic: "Backend",
            question: "Which language is primarily used with Django?",
            options: ["Java", "Python", "C++", "JavaScript"],
            answer: "Python"
        },
        {
            topic: "DSA",
            question: "Which data structure follows FIFO?",
            options: ["Stack", "Queue", "Tree", "Graph"],
            answer: "Queue"
        }
    ];

    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [selectedAnswer, setSelectedAnswer] = useState("");
    const [score, setScore] = useState(0);
    const [finished, setFinished] = useState(false);
    const [quizResults, setQuizResults] = useState([]);

    const question = questions[currentQuestion];

    function handleAnswer(option) {
        setSelectedAnswer(option);
    }

    function handleNext() {
        if (!selectedAnswer) {
            return;
        }

        const result = {
            topic: question.topic,
            correct: selectedAnswer === question.answer
        };

        const updatedResults = [...quizResults, result];

        setQuizResults(updatedResults);

        const updatedScore =
            selectedAnswer === question.answer
                ? score + 1
                : score;

        setScore(updatedScore);

        // Last question
        if (currentQuestion === questions.length - 1) {
            setFinished(true);

            // Send results to Dashboard
            onQuizComplete({
                results: updatedResults,
                score: updatedScore,
                total: questions.length
            });

            return;
        }

        setSelectedAnswer("");
        setCurrentQuestion(currentQuestion + 1);
    }

    function restartQuiz() {
        setCurrentQuestion(0);
        setSelectedAnswer("");
        setScore(0);
        setFinished(false);
        setQuizResults([]);
    }

    return (
        <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">

            {/* Header */}
            <div className="mb-6">
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-indigo-600">
                    Practice
                </p>

                <h2 className="mt-2 text-2xl font-bold text-gray-900">
                    Test your knowledge
                </h2>

                <p className="mt-2 text-gray-600">
                    Practice topics and identify areas that need improvement.
                </p>
            </div>

            {finished ? (

                /* Quiz Result */
                <div className="rounded-xl bg-slate-50 p-8 text-center">

                    <h3 className="text-2xl font-bold text-gray-900">
                        Quiz Completed 🎉
                    </h3>

                    <p className="mt-3 text-lg text-gray-600">
                        You scored {score} out of {questions.length}
                    </p>

                    <button
                        onClick={restartQuiz}
                        className="mt-6 rounded-lg bg-indigo-600 px-5 py-3 font-medium text-white transition hover:bg-indigo-700"
                    >
                        Try Again
                    </button>

                </div>

            ) : (

                /* Active Quiz */
                <div className="rounded-xl bg-slate-50 p-6">

                    <div className="flex items-center justify-between">

                        <p className="text-sm font-medium text-gray-500">
                            {question.topic} • Question {currentQuestion + 1} of {questions.length}
                        </p>

                        <p className="text-sm font-medium text-gray-500">
                            Score: {score}
                        </p>

                    </div>

                    <h3 className="mt-5 text-lg font-semibold text-gray-900">
                        {question.question}
                    </h3>

                    <div className="mt-5 grid gap-3">

                        {question.options.map((option) => (

                            <button
                                key={option}
                                onClick={() => handleAnswer(option)}
                                className={`rounded-lg border p-3 text-left transition ${
                                    selectedAnswer === option
                                        ? "border-indigo-600 bg-indigo-50 text-indigo-700"
                                        : "border-gray-200 bg-white hover:border-indigo-500 hover:bg-indigo-50"
                                }`}
                            >
                                {option}
                            </button>

                        ))}

                    </div>

                    <button
                        onClick={handleNext}
                        disabled={!selectedAnswer}
                        className="mt-6 rounded-lg bg-indigo-600 px-5 py-3 font-medium text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        {currentQuestion === questions.length - 1
                            ? "Finish Quiz"
                            : "Next Question"}
                    </button>

                </div>
            )}

        </div>
    );
}

export default QuizCard;