import React from "react";

const Footer = () => {
  const navLinks = [
    { label: "Home", href: "#" },
    { label: "About", href: "#about" },
    { label: "Projects", href: "#projects" },
    { label: "Contact", href: "#contact" },
  ];

  const socialLinks = [
    { label: "GitHub", url: "https://github.com" },
    { label: "LinkedIn", url: "https://linkedin.com" },
    { label: "Twitter", url: "https://twitter.com" },
  ];

  return (
    <footer className="bg-gray-100 border-t">
      <div className="max-w-5xl mx-auto px-6 py-10 flex flex-col md:flex-row justify-between gap-8">

        <div>
          <h2 className="text-xl font-bold mb-2 text-gray-600">Nourzadid Maulana</h2>
          <p className="text-gray-600 text-sm">
            © {new Date().getFullYear()} All rights reserved.
          </p>
          <p className="text-gray-600 text-sm mt-1">
            Email: nrzddbmln@gmail.com
          </p>
        </div>

        <div>
          <h3 className="font-semibold mb-2 text-gray-600">Navigation</h3>
          <ul className="space-y-1">
            {navLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="text-gray-600 hover:text-black"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-semibold mb-2 text-gray-600">Social</h3>
          <ul className="space-y-1">
            {socialLinks.map((social) => (
              <li key={social.label}>
                <a
                  href={social.url}
                  target="_blank"
                  className="text-gray-600 hover:text-black"
                >
                  {social.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

      </div>
    </footer>
  );
};

export default Footer;