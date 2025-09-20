"use client";

import React from "react";

const Home = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-white">
      <h1 className="text-4xl font-bold mb-4">Welcome to Our Home Page</h1>
      <img
        src="/home.jpg"
        alt="Home"
        className="rounded-lg shadow-lg w-80 h-60 object-cover"
      />
      <p className="mt-6 max-w-xl text-center text-gray-700 text-lg">
        Ye hamara Home page hai jaha apko website ka basic intro milega. 
        Next.js aur Tailwind CSS ke sath bana ye project fast aur responsive hai.
      </p>
    </div>
  );
};

export default Home;
