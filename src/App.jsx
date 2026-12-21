
import { Routes, Route, Link } from "react-router-dom";

import R1BasicRoutes from "./examples/router/R1BasicRoutes";
import R2NavLinks from "./examples/router/R2NavLinks";

function Hub() {
  return (
    <div>
      <h1>React Practice Hub</h1>

      <h3>React Router</h3>

      <ul>
        <li>
          <Link to="/r1">R1 - Basic Routes</Link>
        </li>

        <li>
          <Link to="/r2">R2 - NavLink</Link>
        </li>
      </ul>
    </div>
  );
}

function App() {
  return (
    <div style={{ padding: "16px" }}>
      <Link to="/">🏠 Hub</Link>

      <hr />

      <Routes>
        <Route path="/" element={<Hub />} />

        <Route
          path="/r1/*"
          element={<R1BasicRoutes />}
        />

        <Route
          path="/r2/*"
          element={<R2NavLinks />}
        />
      </Routes>
    </div>
  );
}

export default App;
