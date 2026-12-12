import { Link } from "react-router-dom";
import { committeesData } from "../data/clubData";

export default function Committees() {
  return (
    <section className="page container">
      <h1>Club Committees</h1>
      <p className="lead">Explore the specialized teams that run our workshops and events.</p>

      <div className="grid-2">
        {committeesData.map((committee) => (
          <div key={committee.id} className="card">
            <h2>{committee.name}</h2>
            <p>{committee.focus}</p>
            <Link to="/join-club" className="text-link">
              Join this committee →
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}