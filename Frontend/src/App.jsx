import { Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./Pages/Home";
import BMI from "./Pages/BMI";
import Calories from "./Pages/Calories";
import Result from "./Pages/Result";

function App() {
  const location = useLocation();

  return (
    <>
      {location.pathname !== "/result" && <Navbar />}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/bmi" element={<BMI />} />
        <Route path="/calories" element={<Calories />} />
        <Route path="/result" element={<Result />} />
      </Routes>
    </>
  );
}

export default App;