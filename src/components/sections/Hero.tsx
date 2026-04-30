import React from "react";
import Button from "../ui/Button";

const Hero = () => {
  return (
    <section className="h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 via-white to-gray-100 px-6">

      <div className="text-center max-w-2xl">

        <h1 className="text-4xl md:text-6xl text-gray-600 font-bold mb-4">
          Nourzadid Maulana
        </h1>

        <h2 className="text-xl md:text-2xl text-gray-600 mb-4">
          Junior Developer
        </h2>

        <p className="text-gray-500 mb-8">
          Computer Science student at Central Philippine University, Iloilo City.
        </p>

        <div className="flex justify-center gap-4">

            <a href="#projects">
                <Button variant="primary">
                    View Projects
                </Button>
            </a>

            <a href="#contact">
                <Button variant="outline">
                    Contact Me
                </Button>
             </a>

        </div>

      </div>

    </section>
  );
};

export default Hero;