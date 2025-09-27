import React from "react";

const Footer = () => {
  return (
    <footer
      id="contact"
      className="bg-gray-800 text-gray-300 py-8 px-6 md:px-20"
    >
      <div className="flex flex-col md:flex-row justify-between items-center">
        <div className="text-lg font-bold text-white">IELTSPro</div>
        <div className="space-x-6 mt-4 md:mt-0">
          <a href="#home" className="hover:text-blue-400">Home</a>
          <a href="#features" className="hover:text-blue-400">Features</a>
          <a href="#testimonials" className="hover:text-blue-400">Testimonials</a>
        </div>
        <div className="mt-4 md:mt-0 text-sm">
          📞 +91 98765 43210 | ✉️ info@ieltspro.com
        </div>
      </div>
    </footer>
  );
};

export default Footer;
