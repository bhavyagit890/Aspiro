function About() {
    const aboutCards = [
        {
            title: "Structured Learning",
            description: "Follow a clear path instead of learning randomly."
        },
        {
            title: "Project-Based",
            description: "Build projects that turn your knowledge into practical skills."
        },
        {
            title: "Career Focused",
            description: "Prepare for internships with relevant skills and guidance."
        }
    ];

    return (
        <section className="bg-slate-50 px-6 py-24 md:px-12">
            <div className="mx-auto max-w-5xl">

                {/* Header */}
                <div className="mb-14 text-center">
                    <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-indigo-600">
                        About Aspiro
                    </p>

                    <h1 className="text-4xl font-bold tracking-tight text-gray-900 md:text-5xl">
                        Build skills with purpose
                    </h1>

                    <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-gray-600">
                        Aspiro helps students prepare for internships through
                        structured learning, practical projects and career-focused guidance.
                    </p>
                </div>

                {/* Cards */}
                <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
                    {aboutCards.map((card, index) => (
                        <div
                            key={card.title}
                            className="min-h-60 rounded-2xl border border-gray-200 bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
                        >
                            <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-lg font-bold text-indigo-600">
                                {index + 1}
                            </div>

                            <h3 className="mb-3 text-xl font-semibold text-gray-900">
                                {card.title}
                            </h3>

                            <p className="leading-7 text-gray-600">
                                {card.description}
                            </p>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
}

export default About;