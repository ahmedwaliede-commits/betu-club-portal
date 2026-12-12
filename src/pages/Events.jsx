import { useState } from "react";
import { Link } from "react-router-dom";
import { eventsData } from "../data/clubData";

export default function Events() {
  const [category, setCategory] = useState("All");
  const categories = ["All", "Workshop", "Cybersecurity", "Community"];

  const filtered =
    category === "All"
      ? eventsData
      : eventsData.filter((item) => item.category === category);

  return (
    <section className="page container">
      <h1>Upcoming Club Events</h1>
      <p className="lead">Browse workshops, security sessions, and student meetups.</p>

      <div className="filter-bar">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            className={`chip ${category === cat ? "active" : ""}`}
            onClick={() => setCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid-3">
        {filtered.map((event) => (
          <article key={event.id} className="card">
            <span className="tag">{event.category}</span>
            <h2>{event.title}</h2>
            <p><strong>Date:</strong> {event.date} ({event.time})</p>
            <p><strong>Location:</strong> {event.location}</p>
            <p><strong>Seats Left:</strong> {event.seatsLeft}</p>
            <div className="btn-group">
              <Link
                to="/event-details"
                state={{ event }}
                className="btn btn-secondary"
              >
                Details
              </Link>
              <Link
                to="/register"
                state={{ eventTitle: event.title }}
                className="btn btn-primary"
              >
                Register
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}