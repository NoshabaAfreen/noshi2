"use client";

import React from "react";

const About = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-white">
      <h1 className="text-4xl font-bold mb-4">About Us</h1>
      <img
        src="/about.jpg"
        alt="About"
        className="rounded-lg shadow-lg w-80 h-60 object-cover"
      />
      <p className="mt-6 max-w-xl text-center text-gray-700 text-lg">
        Ye About page hai jaha hum batate hain ke hum Next.js aur Tailwind ke 
        sath modern aur beautiful websites create karte hain. Har project 
        fast, clean aur user-friendly hota hai.
      </p>
    </div>
  );
};

export default About;
