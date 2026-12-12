import { useState } from "react";
import { membersData } from "../data/clubData";

export default function Members() {
  const [query, setQuery] = useState("");

  const matches = membersData.filter(
    (m) =>
      m.name.toLowerCase().includes(query.toLowerCase()) ||
      m.role.toLowerCase().includes(query.toLowerCase()) ||
      m.committee.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <section className="page container">
      <h1>Club Members & Team</h1>
      <p className="lead">Students leading committees, workshops, and campus activities.</p>

      <input
        type="text"
        className="input search-input"
        placeholder="Search member by name, role, or committee..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      <div className="grid-3">
        {matches.map((member) => (
          <div key={member.id} className="card">
            <h3>{member.name}</h3>
            <p><strong>Role:</strong> {member.role}</p>
            <p><strong>Committee:</strong> {member.committee}</p>
            <p><strong>Academic Level:</strong> {member.level}</p>
          </div>
        ))}
      </div>
    </section>
  );
}