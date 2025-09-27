import React from "react";

const Navbar = () => {
  return (
    <nav className="flex justify-between items-center px-6 py-4 shadow-md bg-white fixed w-full z-10">
      <div className="text-2xl font-bold text-blue-600">IELTSPro</div>
      <ul className="hidden md:flex space-x-8 text-gray-700 font-medium">
        <li><a href="#home" className="hover:text-blue-600">Home</a></li>
        <li><a href="#features" className="hover:text-blue-600">Features</a></li>
        <li><a href="#testimonials" className="hover:text-blue-600">Testimonials</a></li>
        <li><a href="#contact" className="hover:text-blue-600">Contact</a></li>
      </ul>
      <button className="bg-blue-600 text-white px-4 py-2 rounded-lg shadow hover:bg-blue-700">
        Join Now
      </button>
    </nav>
  );
};

export default Navbar;
