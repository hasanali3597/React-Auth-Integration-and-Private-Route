import React from "react";
import { Link, NavLink } from "react-router";


const Home = () => {
  return (
    <div className="min-h-screen bg-base-200">
      {/* Hero Section */}
      <div className="hero min-h-[80vh]">
        <div className="hero-content flex-col lg:flex-row-reverse">
          <img
            src="https://i.ibb.co.com/Y4KqM7R6/1adca13025dec4788280d1e91deda6f9-jpg-400x400q75.jpg"
            className="max-w-sm rounded-lg shadow-2xl"
            alt="hero"
          />
          <div>
            <h1 className="text-5xl font-bold">Welcome to Our Website</h1>
            <p className="py-6 text-gray-500">
              Learn React, Firebase Authentication, and build modern web
              applications step by step.
            </p>
            <NavLink to="/login" className="btn btn-primary">
              Get Started
            </NavLink>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="max-w-6xl mx-auto px-4 py-12">
        <h2 className="text-3xl font-bold text-center mb-10">Our Features</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="card bg-base-100 shadow-xl">
            <div className="card-body text-center">
              <h3 className="text-xl font-bold">Fast</h3>
              <p className="text-gray-500">
                Super fast performance with React.
              </p>
            </div>
          </div>

          <div className="card bg-base-100 shadow-xl">
            <div className="card-body text-center">
              <h3 className="text-xl font-bold">Secure</h3>
              <p className="text-gray-500">Firebase authentication security.</p>
            </div>
          </div>

          <div className="card bg-base-100 shadow-xl">
            <div className="card-body text-center">
              <h3 className="text-xl font-bold">Responsive</h3>
              <p className="text-gray-500">Works on all devices.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
