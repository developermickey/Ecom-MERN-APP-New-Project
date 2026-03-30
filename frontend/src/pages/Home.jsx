import React from "react";

const Home = () => {
  return (
    <>
      <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-500 via-white to-purple-500 px-6">
        <div className="text-center max-w-3xl">
          {/* Badge */}
          <span className="inline-block mb-4 px-4 py-1 text-sm font-medium bg-indigo-100 text-indigo-600 rounded-full">
            🔥 Trending Products
          </span>

          {/* Heading */}
          <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 leading-tight mb-6">
            Shop Smarter, <br />
            <span className="text-indigo-600">Live Better</span>
          </h1>

          {/* Description */}
          <p className="text-lg md:text-xl text-gray-600 mb-8">
            Discover premium products at unbeatable prices. Upgrade your
            lifestyle with our curated collections.
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button className="px-6 py-3 bg-indigo-600 text-white font-semibold rounded-xl shadow-md hover:bg-indigo-700 transition duration-300">
              Shop Now 🚀
            </button>

            <button className="px-6 py-3 border border-gray-300 text-gray-700 font-semibold rounded-xl hover:bg-gray-100 transition duration-300">
              Explore Categories
            </button>
          </div>
        </div>
      </section>
      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Our Products
          </h2>
        </div>
      </section>
    </>
  );
};

export default Home;
