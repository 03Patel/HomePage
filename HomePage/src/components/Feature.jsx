import React from "react";

const features = [
  {
    title: "Speaking Practice",
    desc: "Daily speaking sessions with AI + mentors.",
    icon: "🗣️",
  },
  {
    title: "Mock Tests",
    desc: "Weekly test series to boost your confidence.",
    icon: "📑",
  },
  {
    title: "AI Band Score",
    desc: "Get instant feedback & predicted band scores.",
    icon: "🤖",
  },
  {
    title: "Expert Guidance",
    desc: "1-on-1 mentorship from certified trainers.",
    icon: "🎓",
  },
];

const Features = () => {
  return (
    <section id="features" className="py-16 px-8 md:px-20 bg-white">
      <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">
        Why Choose Us?
      </h2>
      <div className="grid md:grid-cols-4 gap-8">
        {features.map((f, i) => (
          <div
            key={i}
            className="bg-gray-50 p-6 rounded-xl shadow hover:shadow-lg transition"
          >
            <div className="text-4xl mb-4">{f.icon}</div>
            <h3 className="font-semibold text-xl text-gray-700">{f.title}</h3>
            <p className="mt-2 text-gray-600">{f.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Features;
