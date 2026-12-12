import { useState } from "react";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../firebase";
import { committeesData } from "../data/clubData";

export default function JoinClub() {
  const [formData, setFormData] = useState({
    fullName: "",
    studentId: "",
    email: "",
    committee: committeesData?.[0]?.name || "",
    skills: ""
  });
  const [error, setError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccessMsg("");

    const trimmedName = formData.fullName.trim();
    const trimmedStudentId = formData.studentId.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedSkills = formData.skills.trim();

    if (!trimmedName || !trimmedStudentId || !trimmedEmail) {
      setError("Please complete your Full Name, Student ID, and Email.");
      return;
    }

    if (!trimmedEmail.includes("@")) {
      setError("Please enter a valid email address.");
      return;
    }

    setSubmitting(true);
    try {
      await addDoc(collection(db, "clubApplications"), {
        fullName: trimmedName,
        studentId: trimmedStudentId,
        email: trimmedEmail,
        committee: formData.committee,
        skills: trimmedSkills,
        createdAt: serverTimestamp()
      });
      setSuccessMsg(`Application submitted for "${formData.committee}"! Welcome to the club.`);
      setFormData({
        fullName: "",
        studentId: "",
        email: "",
        committee: committeesData?.[0]?.name || "",
        skills: ""
      });
    } catch (err) {
      console.error("Error submitting club application:", err);
      setError("Failed to submit your application. Please check your connection and try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="page container">
      <h1>Join the Club</h1>
      <p className="lead">Become an active member and pick the committee that matches your interests.</p>

      <form className="card form-card" onSubmit={handleSubmit} noValidate>
        {error && <div className="alert alert-error">{error}</div>}
        {successMsg && <div className="alert alert-success">{successMsg}</div>}

        <label className="field">
          <span>Full Name *</span>
          <input
            type="text"
            name="fullName"
            className="input"
            value={formData.fullName}
            onChange={handleChange}
            placeholder="Your full name"
          />
        </label>

        <label className="field">
          <span>Student ID *</span>
          <input
            type="text"
            name="studentId"
            className="input"
            value={formData.studentId}
            onChange={handleChange}
            placeholder="Your student ID"
          />
        </label>

        <label className="field">
          <span>Email Address *</span>
          <input
            type="email"
            name="email"
            className="input"
            value={formData.email}
            onChange={handleChange}
            placeholder="name@example.com"
          />
        </label>

        <label className="field">
          <span>Preferred Committee</span>
          <select
            name="committee"
            className="input"
            value={formData.committee}
            onChange={handleChange}
          >
            {committeesData.map((c) => (
              <option key={c.id} value={c.name}>
                {c.name}
              </option>
            ))}
          </select>
        </label>

        <label className="field">
          <span>Skills or Interests</span>
          <textarea
            name="skills"
            rows="3"
            className="input"
            value={formData.skills}
            onChange={handleChange}
            placeholder="Web dev, cybersecurity, design, public speaking..."
          />
        </label>

        <button type="submit" className="btn btn-primary" disabled={submitting}>
          {submitting ? "Sending..." : "Apply to Join"}
        </button>
      </form>
    </section>
  );
}