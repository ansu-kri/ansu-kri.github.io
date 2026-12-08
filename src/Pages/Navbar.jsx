import { Box, IconButton } from "@chakra-ui/react";
import { useEffect, useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import "./Res.css";

const navItems = [
  ["Home", "Home"],
  ["About", "About"],
  ["Skills", "Skills"],
  ["Experience", "Experience"],
  ["Projects", "Project"],
  ["Contact", "Contact"],
];

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("Home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = navItems
      .map(([, id]) => document.getElementById(id))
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

  return (
    <Box as="nav" className={`site-navbar ${scrolled ? "navbar-scrolled" : ""}`} aria-label="Main navigation">
      <Box className="nav-inner">
        <a className="nav-brand" href="#Home" aria-label="Ansu Kumari, home" onClick={closeMenu}>
          <span>AK</span>
        </a>
        <Box className="nav-links">
          {navItems.map(([label, id]) => (
            <a
              key={id}
              href={`#${id}`}
              className={active === id ? "nav-link active" : "nav-link"}
              onClick={() => setActive(id)}
            >
              {label}
            </a>
          ))}
        </Box>
        <a className="nav-resume" href="https://drive.google.com/file/d/11fELNb76q4UlMSlzr2fEBUtYGeo3wW7V/view" target="_blank" rel="noreferrer">
          Resume
        </a>
        <IconButton
          className="nav-menu-button"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          icon={menuOpen ? <FiX /> : <FiMenu />}
          onClick={() => setMenuOpen((open) => !open)}
        />
      </Box>
      {menuOpen && (
        <Box className="nav-mobile-menu">
          {navItems.map(([label, id]) => (
            <a key={id} href={`#${id}`} onClick={closeMenu}>{label}</a>
          ))}
          <a href="https://drive.google.com/file/d/11fELNb76q4UlMSlzr2fEBUtYGeo3wW7V/view" target="_blank" rel="noreferrer">Resume</a>
        </Box>
      )}
    </Box>
  );
}

export default Navbar;