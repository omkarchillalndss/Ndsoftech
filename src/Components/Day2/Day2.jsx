import { Routes, Route, Link } from "react-router-dom";
import CounterApp from "./Counter-app/CounterApp";
import NodeProject from "./node-project/NodeProject";

function Day2() {
  return (
    <div>
      <h2>Day 2 Tasks</h2>
      <nav>
        <ul>
          <li>
            <Link to="counter-app">Counter App</Link>
          </li>
          <li>
            <Link to="node-project">Node Project</Link>
          </li>
        </ul>
      </nav>
      <Routes>
        <Route path="counter-app" element={<CounterApp />} />
        <Route path="node-project" element={<NodeProject />} />
        <Route path="" element={<h3>Select a task for Day 2</h3>} />
      </Routes>
    </div>
  );
}

export default Day2;
