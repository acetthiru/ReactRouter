import { Routes, Route, Link } from "react-router-dom";

function Home() {
  return <h3>🏠 Home page</h3>;
}

function About() {
  return <h3>ℹ About us</h3>;
}

function Contact() {
  return <h3>📞 Contact: hello@example.com</h3>;
}

function R1BasicRoutes() {
  return (
    <div>
      <h2>Example R1: Basic routes</h2>
      <p>
        <Link to="/r1">Home</Link> |{" "}
        <Link to="/r1/about">About</Link> |{" "}
        <Link to="/r1/contact">Contact</Link>
      </p>
      <Routes>
        {/* Matches /r1 when parent route is /r1/* */}
        <Route index element={<Home />} />
        {/* Matches /r1/about */}
        <Route path="about" element={<About />} />
        {/* Matches /r1/contact */}
        <Route path="contact" element={<Contact />} />
      </Routes>
    </div>
  );
}

export default R1BasicRoutes;