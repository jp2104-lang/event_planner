import React, { useState, useEffect } from "react";
import "./EventPlanner.css";

function EventPlanner() {
  // state for dynamic sections (simulated fetch)
  const [categories, setCategories] = useState([]);
  const [features, setFeatures] = useState([]);
  const [testimonials, setTestimonials] = useState([]);

  // contact form state
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  // simulate fetching data (lab requires dynamic rendering)
  useEffect(() => {
    const seedCategories = [
      { heading: "Personal Events", items: ["Weddings", "Birthdays", "Anniversaries"] },
      { heading: "Corporate Events", items: ["Conferences", "Seminars", "Team Building"] },
      { heading: "Social Gatherings", items: ["Reunions", "Meetups", "Parties"] },
    ];

    const seedFeatures = [
      "Customizable event packages",
      "Experienced event coordinators",
      "24/7 customer support",
      "On-site management",
      "Budget planning assistance",
    ];

    const seedTestimonials = [
      {
        name: "Jane Doe",
        review:
          "The Event Planner team made my wedding day absolutely perfect. Highly recommend their services!",
      },
      {
        name: "John Smith",
        review:
          "Our corporate conference went smoothly thanks to their expert planning. Will definitely book again.",
      },
      {
        name: "Maria Santos",
        review: "Fast, reliable, and creative — they thought of everything!",
      },
    ];

    // small timeout to mimic async fetch
    const t = setTimeout(() => {
      setCategories(seedCategories);
      setFeatures(seedFeatures);
      setTestimonials(seedTestimonials);
    }, 200);

    return () => clearTimeout(t);
  }, []);

  // handlers
  const handleGetStarted = () => {
    // simple demo action — labs often expect a button present; keep it lightweight
    alert("Thanks for your interest — demo Get Started clicked.");
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((s) => ({ ...s, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // lab expects a form; actual submission isn't required. We'll just log (or you can send to an API later).
    console.log("Contact form submitted:", form);
    alert("Message sent (demo). Check console for payload.");
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <div className="event-planner-container">
      {/* Header */}
      <header>
        <h1>Event Planner</h1>
      </header>

      {/* Description Section */}
      <section className="description">
        <p>
          We specialize in organizing personal and corporate events — from intimate
          gatherings to large conferences. Let us manage the details so you can enjoy the moment.
        </p>
        <button className="get-started-button" onClick={handleGetStarted}>
          Get Started
        </button>
      </section>

      {/* Events Categories Section (dynamic) */}
      <section className="events_categories">
        {/* The lab asks for <ul> tags containing a heading and <li> items */}
        {categories.map((c, i) => (
          <ul key={i}>
            {/* the lab text specified a heading tag inside each list */}
            <h1>{c.heading}</h1>
            {c.items.map((it, j) => (
              <li key={j}>{it}</li>
            ))}
          </ul>
        ))}
      </section>

      {/* Features Section (dynamic) */}
      <section className="features">
        <h1>Features</h1>
        <ul>
          {features.map((f, i) => (
            <li key={i}>{f}</li>
          ))}
        </ul>
      </section>

      {/* Testimonials Section (dynamic) */}
      <section className="testimonials">
        <h1>Testimonials</h1>
        {testimonials.map((t, i) => (
          <div className="testimonial" key={i}>
            <h2>{t.name}</h2>
            <p>{t.review}</p>
          </div>
        ))}
      </section>

      {/* Contact Section */}
      <section className="contact">
        <h2>Contact Us</h2>
        <form onSubmit={handleSubmit}>
          <input
            name="name"
            type="text"
            placeholder="Your Name"
            value={form.name}
            onChange={handleChange}
            required
          />
          <input
            name="email"
            type="email"
            placeholder="Your Email"
            value={form.email}
            onChange={handleChange}
            required
          />
          <textarea
            name="message"
            placeholder="Your Message"
            rows="4"
            value={form.message}
            onChange={handleChange}
            required
          />
          <button type="submit">Send Message</button>
        </form>
      </section>

      {/* Footer */}
      <footer>
        <p>© 2025 Event Planner. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default EventPlanner;
