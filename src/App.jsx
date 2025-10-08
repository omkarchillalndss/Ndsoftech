import { BrowserRouter as Router, Route, Routes, Link } from "react-router-dom";
import Day1 from "./Components/Day1/Day1.jsx";
import Day2 from "./Components/Day2/Day2.jsx";
import Counter from "./Components/Day2/Counter-app/CounterApp.jsx";

function App() {
  return (
    <Router>
      <div>
        <h1>NDsofttech Solutions</h1>
        <nav>
          <ul>
            <li>
              <Link to="/day1">Day 1</Link>
            </li>
            <li>
              <Link to="/day2">Day 2</Link>
            </li>
          </ul>
        </nav>
        <Routes>
          <Route path="/day1/*" element={<Day1 />} />
          <Route path="/day2/*" element={<Day2 />} />
          <Route
            path="/day2/counter-app"
            element={<Counter initialCount={0} />}
          />
          <Route path="/" element={<h2>Welcome to NDsofttech Solutions</h2>} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
