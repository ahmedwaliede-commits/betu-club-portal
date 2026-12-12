import { newsData } from "../data/clubData";

export default function News() {
  return (
    <section className="page container">
      <h1>Club News & Announcements</h1>
      <p className="lead">Latest updates, open registrations, and recaps from campus activities.</p>

      <div className="stack">
        {newsData.map((item) => (
          <article key={item.id} className="card">
            <span className="tag">{item.date}</span>
            <h2>{item.title}</h2>
            <p>{item.summary}</p>
          </article>
        ))}
      </div>
    </section>
  );
}