"use client";

import React, { useState } from "react";
import Button from "../ui/Button";

const Contact = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.message) {
      alert("Please fill out all fields.");
      return;
    }

    setSubmitted(true);
    setForm({ name: "", email: "", message: "" });

    setTimeout(() => {
      setSubmitted(false);
    }, 3000);
  };

  return (
    <section id="contact" className="py-20 px-6 bg-white">

      <div className="max-w-3xl mx-auto">

        <h2 className="text-3xl font-bold text-center mb-8 text-gray-600">
          Contact Me
        </h2>

        <div className="text-center text-gray-600 mb-6">
          <p>Email: nrzddbmln@gmail.com</p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-4 bg-gray-50 p-6 rounded-lg shadow"
        >

          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={form.name}
            onChange={handleChange}
            className="w-full p-2 border rounded"
          />

          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={form.email}
            onChange={handleChange}
            className="w-full p-2 border rounded"
          />

          <textarea
            name="message"
            placeholder="Your Message"
            value={form.message}
            onChange={handleChange}
            className="w-full p-2 border rounded h-32"
          />

          <Button variant="primary">
            Send Message
          </Button>

          {submitted && (
            <p className="text-green-600 text-center mt-2">
              Message sent successfully!
            </p>
          )}

        </form>

      </div>

    </section>
  );
};

export default Contact;