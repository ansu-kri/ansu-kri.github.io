import { Box, IconButton } from "@chakra-ui/react";
import { useEffect, useRef, useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import { Link } from "react-router-dom";
import "./Res.css";

const navItems = [
  ["Home", "/", "Home"],
  ["About", "/about", "About"],
  ["Skills", "/skills", "Skills"],
  ["Experience", "/experience", "Experience"],
  ["Projects", "/projects", "Project"],
  ["Contact", "/contact", "Contact"],
];

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("Home");
  const navRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = navItems
      .map(([, , id]) => document.getElementById(id))
      .filter(Boolean);
    if (!("IntersectionObserver" in window)) return undefined;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActive(entry.target.id);
      });
    }, { rootMargin: "-35% 0px -55%", threshold: 0 });
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    if (!menuOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event) => {
      if (event.key === "Escape") closeMenu();
    };
    const handleOutsideClick = (event) => {
      if (navRef.current && !navRef.current.contains(event.target)) closeMenu();
    };
    const handleResize = () => {
      if (window.innerWidth > 820) closeMenu();
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("click", handleOutsideClick);
    window.addEventListener("resize", handleResize);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("click", handleOutsideClick);
      window.removeEventListener("resize", handleResize);
    };
  }, [menuOpen]);

  return (
    <Box ref={navRef} as="nav" className={`site-navbar ${scrolled ? "navbar-scrolled" : ""}`} aria-label="Main navigation">
      <Box className="nav-inner">
        <Link className="nav-brand" to="/" aria-label="Ansu Kumari, home" onClick={closeMenu}>
          <span>AK</span>
        </Link>
        <Box className="nav-links">
          {navItems.map(([label, path, id]) => (
            <Link
              key={path}
              to={path}
              className={active === id ? "nav-link active" : "nav-link"}
              onClick={() => { setActive(id); closeMenu(); }}
            >
              {label}
            </Link>
          ))}
        </Box>
        <a className="nav-resume" href="https://drive.google.com/file/d/1iQDQ1Dyqdb1lnIUnGZc98-Zrtr5KRRZK/view" target="_blank" rel="noreferrer">
          Resume
        </a>
        <IconButton
          className="nav-menu-button"
          type="button"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          icon={menuOpen ? <FiX /> : <FiMenu />}
          onClick={() => setMenuOpen((open) => !open)}
        />
      </Box>
      {menuOpen && (
        <Box id="mobile-navigation" className="nav-mobile-menu">
          {navItems.map(([label, path, id]) => (
            <Link key={path} to={path} onClick={() => { setActive(id); closeMenu(); }}>{label}</Link>
          ))}
          <a href="https://drive.google.com/file/d/11fELNb76q4UlMSlzr2fEBUtYGeo3wW7V/view" target="_blank" rel="noreferrer" onClick={closeMenu}>Resume</a>
        </Box>
      )}
    </Box>
  );
}

export default Navbar;