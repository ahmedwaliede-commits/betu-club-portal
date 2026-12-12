import { clubInfo } from "../data/clubData";

export default function About() {
  return (
    <section className="page container">
      <h1>About {clubInfo.name}</h1>
      <p className="lead">{clubInfo.arabicName}</p>

      <div className="card">
        <h2>Our Mission</h2>
        <p>
          We bring students together to build practical skills through hands-on workshops,
          peer mentorship, study groups, and collaborative team projects across campus.
        </p>
        <h3>What We Offer</h3>
        <ul className="bullet-list">
          <li>Technical workshops and interactive coding/lab sessions</li>
          <li>Team-based projects and peer code reviews</li>
          <li>Student leadership and event organization experience</li>
        </ul>
      </div>
    </section>
  );
}