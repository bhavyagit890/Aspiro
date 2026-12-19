import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router";

function Navbar({ logo }) {
    const navigate = useNavigate();
    useLocation(); // Re-render navbar whenever the route changes
    const [menuOpen, setMenuOpen] = useState(false);

    const isAuthenticated = Boolean(localStorage.getItem("accessToken"));

    const handleLogout = () => {
        localStorage.removeItem("accessToken");
        localStorage.removeItem("refreshToken");
        setMenuOpen(false);
        navigate("/login", { replace: true });
    };

    const links = [
        { id: 1, name: "Home", path: "/" },
        { id: 2, name: "Features", path: "#features" },
        { id: 3, name: "Roadmap", path: "#roadmap" },
        { id: 4, name: "About", path: "/about" },
        isAuthenticated
            ? { id: 5, name: "Dashboard", path: "/dashboard" }
            : { id: 5, name: "Login", path: "/login" }
    ];

    return (
        <nav className="relative flex items-center justify-between px-6 py-5 md:px-12">

            <h1 className="text-2xl font-bold text-gray-900 md:text-3xl">
                {logo}
            </h1>

            {/* Desktop navigation */}
            <ul className="hidden items-center gap-8 md:flex">
                {links.map((link) => (
                    <li key={link.id}>
                        {link.name === "Features" || link.name === "Roadmap" ? (
                            <button
                                onClick={() =>
                                    navigate(
                                        link.name === "Features"
                                            ? "/#features"
                                            : "/#roadmap"
                                    )
                                }
                                className="bg-transparent p-0 text-gray-700 transition hover:text-indigo-600"
                            >
                                {link.name}
                            </button>
                        ) : (
                            <Link
                                to={link.path}
                                className="text-gray-700 transition hover:text-indigo-600"
                            >
                                {link.name}
                            </Link>
                        )}
                    </li>
                ))}
            </ul>

            {/* Desktop button */}
            {isAuthenticated ? (
                <button
                    onClick={handleLogout}
                    className="hidden rounded-lg bg-red-600 px-5 py-3 font-medium text-white transition hover:bg-red-700 md:block"
                >
                    Logout
                </button>
            ) : (
                <button
                    onClick={() => navigate("/login")}
                    className="hidden rounded-lg bg-indigo-600 px-5 py-3 font-medium text-white transition hover:bg-indigo-700 md:block"
                >
                    Get Started
                </button>
            )}

            {/* Mobile menu button */}
            <button
                onClick={() => setMenuOpen(!menuOpen)}
                className="rounded-lg p-2 text-2xl text-gray-700 md:hidden"
            >
                {menuOpen ? "✕" : "☰"}
            </button>

            {/* Mobile menu */}
            {menuOpen && (
                <div className="absolute left-0 top-full z-50 w-full border-t border-gray-200 bg-white p-6 shadow-lg md:hidden">
                    <ul className="flex flex-col gap-5">
                        {links.map((link) => (
                            <li key={link.id}>
                                {link.name === "Features" || link.name === "Roadmap" ? (
                                    <button
                                        onClick={() => {
                                            navigate(
                                                link.name === "Features"
                                                    ? "/#features"
                                                    : "/#roadmap"
                                            );
                                            setMenuOpen(false);
                                        }}
                                        className="bg-transparent p-0 text-gray-700 transition hover:text-indigo-600"
                                    >
                                        {link.name}
                                    </button>
                                ) : (
                                    <Link
                                        to={link.path}
                                        onClick={() => setMenuOpen(false)}
                                        className="text-gray-700 transition hover:text-indigo-600"
                                    >
                                        {link.name}
                                    </Link>
                                )}
                            </li>
                        ))}

                        <li>
                            {isAuthenticated ? (
                                <button
                                    onClick={handleLogout}
                                    className="w-full rounded-lg bg-red-600 px-5 py-3 font-medium text-white transition hover:bg-red-700"
                                >
                                    Logout
                                </button>
                            ) : (
                                <button
                                    onClick={() => {
                                        navigate("/login");
                                        setMenuOpen(false);
                                    }}
                                    className="w-full rounded-lg bg-indigo-600 px-5 py-3 font-medium text-white transition hover:bg-indigo-700"
                                >
                                    Get Started
                                </button>
                            )}
                        </li>
                    </ul>
                </div>
            )}
        </nav>
    );
}

export default Navbar;