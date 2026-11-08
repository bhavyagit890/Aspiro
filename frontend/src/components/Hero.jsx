import { useNavigate } from "react-router";

function Hero() {
    const navigate = useNavigate();
    return (
        <section className="flex min-h-[70vh] flex-col items-center justify-between gap-12 px-6 py-12 md:flex-row md:px-12 md:py-20">

            <div className="w-full max-w-xl">
                <h1 className="text-4xl font-bold leading-tight sm:text-5xl">
                    Learn. Build. Get Hired.
                </h1>

                <p className="mt-6 text-lg leading-8 text-gray-600">
                    Aspiro helps students prepare for internships
                    with structured roadmaps, projects and
                    AI-powered guidance.
                </p>
<button
    onClick={() => navigate("/login")}
    className="mt-8 rounded-lg bg-indigo-600 px-6 py-3 font-medium text-white transition hover:bg-indigo-700"
>
    Start Learning
</button>
            </div>

            <div className="w-full max-w-xl">
                <div className="rounded-2xl bg-white p-8 shadow-xl">

                    <h3 className="mb-6 text-xl font-bold">
                        Your Learning Progress
                    </h3>

                    {/* DSA */}
                    <p className="mt-4 text-sm font-medium text-gray-700">
                        DSA
                    </p>

                    <div className="h-3 overflow-hidden rounded-full bg-gray-200">
                        <div className="h-full w-[70%] rounded-full bg-indigo-600"></div>
                    </div>

                    {/* React */}
                    <p className="mt-4 text-sm font-medium text-gray-700">
                        React
                    </p>

                    <div className="h-3 overflow-hidden rounded-full bg-gray-200">
                        <div className="h-full w-[55%] rounded-full bg-indigo-600"></div>
                    </div>

                    {/* Backend */}
                    <p className="mt-4 text-sm font-medium text-gray-700">
                        Backend
                    </p>

                    <div className="h-3 overflow-hidden rounded-full bg-gray-200">
                        <div className="h-full w-[35%] rounded-full bg-indigo-600"></div>
                    </div>

                </div>
            </div>

        </section>
    );
}

export default Hero;