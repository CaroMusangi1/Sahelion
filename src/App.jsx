import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";

function PlaceholderPage({ title }) {
  return (
    <section className="mx-auto max-w-5xl px-4 py-20 sm:px-6 lg:px-8">
      <h1 className="font-display text-3xl font-bold text-deep-green">
        {title}
      </h1>
      <p className="mt-3 text-base text-charcoal/85">
        Ready to build this page next in our step-by-step sequence.
      </p>
    </section>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <MainLayout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route
            path="/services"
            element={<Services />}
          />
          <Route
            path="/approach"
            element={<PlaceholderPage title="Our Approach" />}
          />
          <Route
            path="/impact"
            element={<PlaceholderPage title="Our Impact" />}
          />
          <Route path="/team" element={<PlaceholderPage title="Our Team" />} />
          <Route
            path="/contact"
            element={<PlaceholderPage title="Contact Us" />}
          />
        </Routes>
      </MainLayout>
    </BrowserRouter>
  );
}