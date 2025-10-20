import { useState, useEffect } from "react";
import logo from "../assets/images/logo.jpg";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeLink, setActiveLink] = useState("home");
  const [isScrolled, setIsScrolled] = useState(false);

  // Handle scroll effect for navbar background
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Handle active link based on hash
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.substring(1) || "home";
      setActiveLink(hash);
    };

    handleHashChange();
    window.addEventListener("hashchange", handleHashChange);

    return () => {
      window.removeEventListener("hashchange", handleHashChange);
    };
  }, []);

  // Intersection Observer for active section detection
  useEffect(() => {
    const sections = document.querySelectorAll("section[id]");
    
    const observerOptions = {
      root: null,
      rootMargin: "-50% 0px -50% 0px",
      threshold: 0,
    };

    const observerCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveLink(entry.target.id);
          window.history.replaceState(null, null, `#${entry.target.id}`);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    sections.forEach((section) => observer.observe(section));

    return () => {
      sections.forEach((section) => observer.unobserve(section));
    };
  }, []);

  // Smooth scroll to section
  const handleNavClick = (e, href) => {
    e.preventDefault();
    const section = href.substring(1);
    const element = document.getElementById(section);
    
    if (element) {
      const offsetTop = element.offsetTop - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: "smooth",
      });
    }

    setActiveLink(section);
    setIsOpen(false);
  };

  const LinkItem = ({ href, children }) => {
    const section = href.substring(1);
    const isActive = activeLink === section;

    return (
      <li className="relative group">
        <a
          href={href}
          onClick={(e) => handleNavClick(e, href)}
          className={`
            relative px-4 py-2 rounded-lg font-medium transition-all duration-300
            ${
              isActive
                ? "text-purple-400"
                : "text-white hover:text-purple-300"
            }
          `}
        >
          {children}
          
          {/* Animated underline */}
          <span
            className={`
              absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-purple-400 to-pink-500
              transition-all duration-300 ease-out
              ${isActive ? "w-full" : "w-0 group-hover:w-full"}
            `}
          />
        </a>
      </li>
    );
  };

  return (
    <nav
      className={`
        fixed top-0 w-full z-50 px-6 py-4 text-white
        transition-all duration-300 ease-in-out
        ${
          isScrolled
            ? "bg-purple-900/95 backdrop-blur-lg shadow-xl"
            : "bg-purple-900/50 backdrop-blur-md shadow-lg"
        }
      `}
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        {/* Logo Section */}
        <div className="flex items-center gap-3 group">
          <div
            className="
              relative w-12 h-12 rounded-xl overflow-hidden
              shadow-lg hover:shadow-purple-500/50
              transition-all duration-300 ease-in-out
              hover:scale-110 hover:rotate-3
            "
          >
            {/* Gradient overlay on hover */}
            <div
              className="
                absolute inset-0 bg-gradient-to-br from-purple-500 via-pink-500 to-blue-500
                opacity-0 group-hover:opacity-20
                transition-opacity duration-300 ease-in-out
              "
            />

            <img
              src={logo}
              alt="Chill-BDX Logo"
              className="w-full h-full object-cover relative z-10"
            />
          </div>

          <span
            className="
              text-xl font-bold hidden sm:block
              bg-gradient-to-r from-white via-purple-200 to-white bg-clip-text
              group-hover:text-transparent transition-all duration-300
            "
          >
            Chill-BDX
          </span>
        </div>

        {/* Desktop Navigation */}
        <ul className="hidden md:flex gap-2 items-center">
          <LinkItem href="#home">Home</LinkItem>
          <LinkItem href="#skills">Skills</LinkItem>
          <LinkItem href="#contact">Contact</LinkItem>
        </ul>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="
            md:hidden w-10 h-10 flex items-center justify-center
            rounded-lg bg-purple-700/50 hover:bg-purple-600/70
            transition-all duration-300 ease-in-out
            hover:scale-110 active:scale-95
          "
          aria-label="Toggle menu"
          aria-expanded={isOpen}
        >
          <div className="relative w-5 h-5 flex items-center justify-center">
            {/* Hamburger Icon */}
            <span
              className={`
                absolute w-5 h-0.5 bg-white rounded-full
                transition-all duration-300 ease-in-out
                ${isOpen ? "rotate-45" : "-translate-y-1.5"}
              `}
            />
            <span
              className={`
                absolute w-5 h-0.5 bg-white rounded-full
                transition-all duration-300 ease-in-out
                ${isOpen ? "opacity-0" : "opacity-100"}
              `}
            />
            <span
              className={`
                absolute w-5 h-0.5 bg-white rounded-full
                transition-all duration-300 ease-in-out
                ${isOpen ? "-rotate-45" : "translate-y-1.5"}
              `}
            />
          </div>
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`
          md:hidden overflow-hidden
          transition-all duration-300 ease-in-out
          ${
            isOpen
              ? "max-h-64 opacity-100 mt-4"
              : "max-h-0 opacity-0 mt-0"
          }
        `}
      >
        <ul
          className="
            flex flex-col gap-2 p-4 rounded-2xl
            bg-purple-800/90 backdrop-blur-md
            border border-purple-500/20
          "
        >
          <LinkItem href="#home">Home</LinkItem>
          <LinkItem href="#skills">Skills</LinkItem>
          <LinkItem href="#contact">Contact</LinkItem>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
