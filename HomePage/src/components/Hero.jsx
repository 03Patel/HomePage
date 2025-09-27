import React from "react";

const Hero = () => {
  return (
    <section
      id="home"
      className="pt-24 md:pt-32 flex flex-col md:flex-row items-center px-8 md:px-20 bg-gray-50"
    >
      <div className="flex-1 text-center md:text-left">
        <h1 className="text-4xl md:text-6xl font-bold text-gray-800 leading-tight">
          Achieve Your Desired <span className="text-blue-600">IELTS Band</span>
        </h1>
        <p className="mt-4 text-gray-600 text-lg">
          Learn with expert mentors, AI-driven band prediction, and unlimited practice sessions.
        </p>
        <button className="mt-6 px-6 py-3 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700">
          Get Started
        </button>
      </div>
      <div className="flex-1 mt-8 md:mt-0">
       
      </div>
    </section>
  );
};

export default Hero;
