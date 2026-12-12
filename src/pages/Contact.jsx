import { useState } from "react";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../firebase";
import { clubInfo } from "../data/clubData";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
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

    const trimmedName = formData.name.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedSubject = formData.subject.trim();
    const trimmedMessage = formData.message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setError("Please fill in your Name, Email, and Message.");
      return;
    }

    if (!trimmedEmail.includes("@")) {
      setError("Please enter a valid email address.");
      return;
    }

    setSubmitting(true);
    try {
      await addDoc(collection(db, "contactMessages"), {
        name: trimmedName,
        email: trimmedEmail,
        subject: trimmedSubject,
        message: trimmedMessage,
        createdAt: serverTimestamp()
      });
      setSuccessMsg("Your message has been sent! Our team will get back to you soon.");
      setFormData({ name: "", email: "", subject: "", message: "" });
    } catch (err) {
      console.error("Error sending contact message:", err);
      setError("Failed to send your message. Please check your connection and try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="page container">
      <h1>Contact Us</h1>
      <p className="lead">Have a question, proposal, or collaboration idea? Reach out to us.</p>

      <div className="grid-2">
        <form className="card form-card" onSubmit={handleSubmit} noValidate>
          {error && <div className="alert alert-error">{error}</div>}
          {successMsg && <div className="alert alert-success">{successMsg}</div>}

          <label className="field">
            <span>Your Name *</span>
            <input
              type="text"
              name="name"
              className="input"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your name"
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
            <span>Subject</span>
            <input
              type="text"
              name="subject"
              className="input"
              value={formData.subject}
              onChange={handleChange}
              placeholder="Topic or inquiry"
            />
          </label>

          <label className="field">
            <span>Message *</span>
            <textarea
              name="message"
              rows="4"
              className="input"
              value={formData.message}
              onChange={handleChange}
              placeholder="Write your message here..."
            />
          </label>

          <button type="submit" className="btn btn-primary" disabled={submitting}>
            {submitting ? "Sending..." : "Send Message"}
          </button>
        </form>

        <div className="card">
          <h2>Club Details</h2>
          <p><strong>Club:</strong> {clubInfo.name}</p>
          <p><strong>Email:</strong> {clubInfo.email}</p>
          <p><strong>Location:</strong> {clubInfo.location}</p>
        </div>
      </div>
    </section>
  );
}