import { Link } from "react-router-dom";
import { clubInfo, eventsData, newsData } from "../data/clubData";

export default function Home() {
  return (
    <section className="page container">
      <div className="hero">
        <p className="badge">{clubInfo.arabicName}</p>
        <h1>{clubInfo.name}</h1>
        <p className="lead">{clubInfo.tagline}</p>
        <div className="btn-group">
          <Link to="/events" className="btn btn-primary">Explore Events</Link>
          <Link to="/register" className="btn btn-secondary">Register Now</Link>
        </div>
      </div>

      <div className="grid-2">
        <div className="card">
          <h2>Upcoming Events</h2>
          {eventsData.slice(0, 2).map((ev) => (
            <div key={ev.id} className="list-item">
              <h3>{ev.title}</h3>
              <p>{ev.date} — {ev.location}</p>
            </div>
          ))}
          <Link to="/events" className="text-link">View all events →</Link>
        </div>

        <div className="card">
          <h2>Latest Club News</h2>
          {newsData.map((item) => (
            <div key={item.id} className="list-item">
              <h3>{item.title}</h3>
              <p>{item.date}: {item.summary}</p>
            </div>
          ))}
          <Link to="/news" className="text-link">All announcements →</Link>
        </div>
      </div>
    </section>
  );
}