import { Link } from "react-router-dom";
import { clubInfo } from "../data/clubData";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div>
          <h3>{clubInfo.name}</h3>
          <p>{clubInfo.arabicName}</p>
          <p>{clubInfo.location}</p>
        </div>

        <div className="footer-links">
          <Link to="/events">Events</Link>
          <Link to="/members">Members</Link>
          <Link to="/register">Register</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <div className="footer-meta">
          <p>Email: {clubInfo.email}</p>
          <p>© {new Date().getFullYear()} {clubInfo.name}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}