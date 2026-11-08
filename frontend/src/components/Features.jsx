function Features() {
    const features = [
        {
            title: "Structured Roadmaps",
            description: "Follow clear learning paths for your career goals."
        },
        {
            title: "AI Guidance",
            description: "Get personalized guidance while you learn."
        },
        {
            title: "Real Projects",
            description: "Build practical projects that strengthen your portfolio."
        }
    ];

    return (
        <section
            id="features"
            className="bg-slate-50 py-24"
        >
            <div className="mx-auto max-w-5xl px-6">

                <div className="mb-14 text-center">
                    <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-indigo-600">
                        Why Aspiro
                    </p>

                    <h2 className="text-4xl font-bold tracking-tight text-gray-900 md:text-5xl">
                        Everything you need to grow
                    </h2>

                    <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-gray-600">
                        Learn with structure, get guidance when you need it,
                        and build projects that actually strengthen your portfolio.
                    </p>
                </div>

                {/* Grid belongs here */}
                <div className="grid grid-cols-1 gap-8 md:grid-cols-3">

                    {features.map((feature, index) => (
                        /* Individual card */
                        <div
                            key={feature.title}
                            className="min-h-64 rounded-2xl border border-gray-200 bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
                        >
                            <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-lg font-bold text-indigo-600">
                                {index + 1}
                            </div>

                            <h3 className="mb-3 text-xl font-semibold text-gray-900">
                                {feature.title}
                            </h3>

                            <p className="leading-7 text-gray-600">
                                {feature.description}
                            </p>
                        </div>
                    ))}

                </div>
            </div>
        </section>
    );
}

export default Features;