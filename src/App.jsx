 import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import Songs from "./pages/Songs";
import Lyrics from "./pages/Lyrics";
import Contact from "./pages/Contact";
import Apps from "./pages/Apps";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <nav>
        <h2>Music Hub</h2>

        <div>
          <Link to="/">Home</Link>
          <Link to="/songs">Songs</Link>
          <Link to="/lyrics">Lyrics</Link>
          <Link to="/apps">Apps</Link>
          <Link to="/contact">Contact</Link>
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/songs" element={<Songs />} />
        <Route path="/lyrics" element={<Lyrics />} />
        <Route path="/apps" element={<Apps />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;