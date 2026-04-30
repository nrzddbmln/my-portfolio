import React from "react";

const About = () => {
  const skills = [
    "HTML",
    "CSS",
    "JavaScript",
    "TypeScript",
    "React",
    "Next.js",
    "Tailwind CSS",
  ];

  return (
    <section id="about" className="py-20 px-6 bg-white">

      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-10 items-center">

        <div>

          <h2 className="text-3xl font-bold mb-4 text-gray-600">
            About Me
          </h2>

          <p className="text-gray-600 mb-4">
            I am a passionate junior developer currently taking up Computer Science at Central Philippine University, Iloilo City.
          </p>

          <p className="text-gray-600 mb-6">
            I am currently studying advanced software development and continuously
            learning new technologies to improve my skills.
          </p>

          <h3 className="font-semibold mb-2 text-gray-600">Skills</h3>

          <div className="flex flex-wrap gap-2">
            {skills.map((skill) => (
              <span
                key={skill}
                className="bg-gray-700 text-white px-3 py-1 text-sm rounded-full"
              >
                {skill}
              </span>
            ))}
          </div>

        </div>

        <div className="flex justify-center">
          <img
            src="/profile.jpg"
            alt="Profile"
            className="rounded-lg shadow-md w-64 h-64 object-cover"
          />
        </div>

      </div>

    </section>
  );
};

export default About;