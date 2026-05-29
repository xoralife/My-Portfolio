import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { navLinks } from '/src/constrants/Data.js';

function scrollToId(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}


const Navbar = () => {
  const [active, setActive] = useState("");
  const [toggle, setToggle] = useState(false);
  const location = useLocation();

  return (
    <nav className="w-full flex items-center py-5 fixed top-0 z-20 bg-primary/80 backdrop-blur-md border-b border-white/5">
      <div className="w-full flex justify-between items-center max-w-7xl mx-auto px-6">
        <Link
          to="/"
          className="flex items-center gap-2"
          onClick={() => {
            setActive("");
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        >
          <p className="text-white text-[18px] font-bold cursor-pointer flex">
XORA&nbsp;<span className="text-accent hidden sm:block font-mono">LIFE</span>
          </p>
        </Link>

        {/* Desktop Navigation */}
        <ul className="list-none hidden sm:flex flex-row gap-10">
          {navLinks.map((link) => (
            <li
              key={link.id}
              className={`${
                (location.pathname === '/' && link.path !== '/') || location.pathname === link.path
                  ? "text-accent"
                  : "text-secondary"
              } hover:text-white text-[16px] font-medium cursor-pointer transition-colors duration-300`}
            >
              <a
                href={link.path}
                onClick={(e) => {
                  e.preventDefault();
                  // For landing single-page mode, map /about -> #about, etc.
                  const id = link.path.replace('/', '') || 'home';
                  if (location.pathname !== '/') {
                    // If user is not on landing, navigate home first.
                    window.location.pathname = '/';
                    setTimeout(() => scrollToId(id), 50);
                  } else {
                    scrollToId(id);
                  }
                }}
              >
                {link.title}
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile Navigation */}
        <div className="sm:hidden flex flex-1 justify-end items-center">
          <button onClick={() => setToggle(!toggle)}>
            {toggle ? <X className="text-white" /> : <Menu className="text-white" />}
          </button>

          <div className={`${!toggle ? "hidden" : "flex"} p-6 bg-primary absolute top-20 right-0 mx-4 my-2 min-w-[140px] z-10 rounded-xl border border-white/10 shadow-2xl`}>
            <ul className="list-none flex justify-end items-start flex-col gap-4">
              {navLinks.map((link) => (
                <li
                  key={link.id}
                  className="font-medium cursor-pointer text-[16px] text-white"
                  onClick={() => {
                    setToggle(!toggle);
                    setActive(link.title);
                  }}
                >
                  <a
                    href={link.path}
                    onClick={(e) => {
                      e.preventDefault();
                      const id = link.path.replace('/', '') || 'home';
                      if (location.pathname !== '/') {
                        window.location.pathname = '/';
                        setTimeout(() => scrollToId(id), 50);
                      } else {
                        scrollToId(id);
                      }
                    }}
                  >
                    {link.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;