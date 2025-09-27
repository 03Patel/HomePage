import React from "react";

const testimonials = [
  {
    name: "Ananya",
    review:
      "I scored Band 8 thanks to IELTSPro. The mock tests felt just like the real exam!",
  },
  {
    name: "Rohan",
    review:
      "The AI feedback was spot on. Helped me improve speaking quickly.",
  },
  {
    name: "Fatima",
    review:
      "Very supportive mentors. The practice platform is amazing!",
  },
];

const Testimonials = () => {
  return (
    <section id="testimonials" className="py-16 px-8 md:px-20 bg-gray-50">
      <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">
        What Our Students Say
      </h2>
      <div className="grid md:grid-cols-3 gap-8">
        {testimonials.map((t, i) => (
          <div
            key={i}
            className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition"
          >
            <p className="text-gray-600 italic">“{t.review}”</p>
            <h4 className="mt-4 font-semibold text-blue-600">- {t.name}</h4>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;
