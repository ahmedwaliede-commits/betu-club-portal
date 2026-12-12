import { Link, useLocation } from "react-router-dom";
import { eventsData } from "../data/clubData";

export default function EventDetails() {
  const location = useLocation();
  const event = location.state?.event || eventsData[0];

  return (
    <section className="page container">
      <div className="card detail-card">
        <span className="tag">{event.category}</span>
        <h1>{event.title}</h1>
        <p className="lead">{event.description}</p>

        <div className="meta-box">
          <p><strong>Date:</strong> {event.date}</p>
          <p><strong>Time:</strong> {event.time}</p>
          <p><strong>Location:</strong> {event.location}</p>
          <p><strong>Speaker / Instructor:</strong> {event.speaker}</p>
          <p><strong>Available Seats:</strong> {event.seatsLeft}</p>
        </div>

        <div className="btn-group">
          <Link to="/register" state={{ eventTitle: event.title }} className="btn btn-primary">
            Register for This Event
          </Link>
          <Link to="/events" className="btn btn-secondary">
            Back to Events
          </Link>
        </div>
      </div>
    </section>
  );
}