import { Routes, Route } from "react-router";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import About from "./pages/About";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import CareerGoal from "./pages/CareerGoal";
function App() {
    return (
        <>
            <Navbar logo="Aspiro" />

            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/login" element={<Login />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/career-goal" element={<CareerGoal />} />
            </Routes>
        </>
    );
}

export default App;