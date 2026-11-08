function Roadmap() {
    const roadmap = [
        {
            title: "DSA",
            description: "Build your problem-solving foundation.",
            status: "Completed"
        },
        {
            title: "React",
            description: "Learn frontend development with React.",
            status: "In Progress"
        },
        {
            title: "Backend",
            description: "Learn APIs, Django and databases.",
            status: "Locked"
        }
    ];

    return (
        <section
            id="roadmap"
            className="bg-white px-6 py-24 md:px-12"
        >
            <div className="mx-auto max-w-5xl">

                {/* Heading */}
                <div className="mb-14 text-center">
                    <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-indigo-600">
                        Your Journey
                    </p>

                    <h2 className="text-4xl font-bold tracking-tight text-gray-900 md:text-5xl">
                        Your Learning Roadmap
                    </h2>

                    <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-gray-600">
                        Follow a structured path from problem solving to
                        frontend and backend development.
                    </p>
                </div>

                {/* Roadmap cards */}
                <div className="grid grid-cols-1 gap-8 md:grid-cols-3">

                    {roadmap.map((item) => (

                        <div
                            key={item.title}
                            className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
                        >

                            <h3 className="mb-3 text-2xl font-semibold text-gray-900">
                                {item.title}
                            </h3>

                            <p className="mb-6 leading-7 text-gray-600">
                                {item.description}
                            </p>

                            {/* Status */}
                            <span
                                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium ${
                                    item.status === "Completed"
                                        ? "bg-green-100 text-green-700"
                                        : item.status === "In Progress"
                                        ? "bg-blue-100 text-blue-700"
                                        : "bg-gray-100 text-gray-600"
                                }`}
                            >
                                {item.status === "Completed" && "✓"}
                                {item.status === "In Progress" && "●"}
                                {item.status === "Locked" && "🔒"}

                                {item.status}
                            </span>

                        </div>

                    ))}

                </div>
            </div>
        </section>
    );
}

export default Roadmap;