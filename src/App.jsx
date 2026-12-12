import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Events from "./pages/Events";
import EventDetails from "./pages/EventDetails";
import Members from "./pages/Members";
import Register from "./pages/Register";
import JoinClub from "./pages/JoinClub";
import News from "./pages/News";
import Committees from "./pages/Committees";
import About from "./pages/About";
import Contact from "./pages/Contact";

export default function App() {
  return (
    <BrowserRouter>
      <div className="app-shell">
        <Navbar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/events" element={<Events />} />
            <Route path="/event-details" element={<EventDetails />} />
            <Route path="/members" element={<Members />} />
            <Route path="/register" element={<Register />} />
            <Route path="/join-club" element={<JoinClub />} />
            <Route path="/news" element={<News />} />
            <Route path="/committees" element={<Committees />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}