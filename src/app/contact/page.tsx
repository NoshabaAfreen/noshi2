"use client";

import React from "react";

const Contact = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-white">
      <h1 className="text-4xl font-bold mb-4">Contact Us</h1>
      <img
        src="/contact.jpg"
        alt="Contact"
        className="rounded-lg shadow-lg w-80 h-60 object-cover"
      />
      <p className="mt-6 max-w-xl text-center text-gray-700 text-lg">
        Ye Contact page hai. Agar aapko koi sawal ya feedback dena hai to 
        hume email karein ya phone call karein. Hum hamesha madad ke liye ready hain.
      </p>
    </div>
  );
};

export default Contact;
