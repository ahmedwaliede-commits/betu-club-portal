import { useState } from "react";
import { useLocation } from "react-router-dom";
import { collection, addDoc, serverTimestamp, query, where, getDocs } from "firebase/firestore";
import { db } from "../firebase";
import { eventsData } from "../data/clubData";

export default function Register() {
  const location = useLocation();
  const initialEvent = location.state?.eventTitle || eventsData?.[0]?.title || "";

  const [formData, setFormData] = useState({
    fullName: "",
    studentId: "",
    email: "",
    eventName: initialEvent,
    notes: ""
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
    const trimmedNotes = formData.notes.trim();

    if (!trimmedName || !trimmedStudentId || !trimmedEmail) {
      setError("Please fill in all required fields (Full Name, Student ID, and Email).");
      return;
    }

    if (!trimmedEmail.includes("@")) {
      setError("Please enter a valid email address.");
      return;
    }

    setSubmitting(true);
    try {
      const registrationsRef = collection(db, "eventRegistrations");
      const duplicateQuery = query(
        registrationsRef,
        where("studentId", "==", trimmedStudentId),
        where("eventName", "==", formData.eventName)
      );
      const existingDocs = await getDocs(duplicateQuery);

      if (!existingDocs.empty) {
        setError(`Student ID (${trimmedStudentId}) is already registered for "${formData.eventName}".`);
        setSubmitting(false);
        return;
      }

      await addDoc(registrationsRef, {
        fullName: trimmedName,
        studentId: trimmedStudentId,
        email: trimmedEmail,
        eventName: formData.eventName,
        notes: trimmedNotes,
        createdAt: serverTimestamp()
      });

      setSuccessMsg(`Registration confirmed for "${formData.eventName}"! We look forward to seeing you.`);
      setFormData({
        fullName: "",
        studentId: "",
        email: "",
        eventName: initialEvent,
        notes: ""
      });
    } catch (err) {
      console.error("Error submitting registration:", err);
      setError("Failed to submit your registration. Please check your connection and try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="page container">
      <h1>Event Registration</h1>
      <p className="lead">Reserve your seat in an upcoming club workshop or session.</p>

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
            placeholder="e.g., Ahmed Walied"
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
            placeholder="e.g., 20251234"
          />
        </label>

        <label className="field">
          <span>University / Personal Email *</span>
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
          <span>Select Event *</span>
          <select
            name="eventName"
            className="input"
            value={formData.eventName}
            onChange={handleChange}
          >
            {eventsData.map((ev) => (
              <option key={ev.id} value={ev.title}>
                {ev.title} ({ev.date})
              </option>
            ))}
          </select>
        </label>

        <label className="field">
          <span>Notes (Optional)</span>
          <textarea
            name="notes"
            rows="3"
            className="input"
            value={formData.notes}
            onChange={handleChange}
            placeholder="Any questions or prerequisites..."
          />
        </label>

        <button type="submit" className="btn btn-primary" disabled={submitting}>
          {submitting ? "Submitting..." : "Submit Registration"}
        </button>
      </form>
    </section>
  );
}