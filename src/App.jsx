import { Routes, Route, Link } from "react-router-dom";
import R1BasicRoutes from "./examples/router/R1BasicRoutes";

// HUB COMPONENT
function Hub() {
  return (
    <div>
      <h1>React Practice Hub</h1>

      <h3>React Router</h3>

      <ul>
        {/* Router links go here */}
        <li>
          <Link to="/r1">R1 · Basic routes</Link>
        </li>
      </ul>

      <h3>Context API</h3>
      <ul>
        {/* Context links go here */}
      </ul>

      <h3>Axios</h3>
      <ul>
        {/* Axios links go here */}
      </ul>
    </div>
  );
}

// APP COMPONENT
function App() {
  return (
    <div style={{ padding: "16px" }}>
      <Link to="/">🏠 Hub</Link>

      <hr />

      {/* ROUTES */}
      <Routes>
        <Route path="/" element={<Hub />} />

        {/* R1: Basic Routes */}
        <Route
          path="/r1/*"
          element={<R1BasicRoutes />}
        />
      </Routes>
    </div>
  );
}

export default App;