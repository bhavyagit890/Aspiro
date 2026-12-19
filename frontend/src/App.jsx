import { Routes, Route } from "react-router";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import About from "./pages/About";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import CareerGoal from "./pages/CareerGoal";
import ProtectedRoute from "./routes/ProtectedRoute";
import Signup from "./pages/Signup";

function App() {
    return (
        <>
            <Navbar logo="Aspiro" />

            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<Signup />} />
                <Route
                    path="/dashboard"
                    element={
                        <ProtectedRoute>
                            <Dashboard />
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="/career-goal"
                    element={
                        <ProtectedRoute>
                            <CareerGoal />
                        </ProtectedRoute>
                    }
                />
            </Routes>
        </>
    );
}

export default App;