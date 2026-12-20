import { useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import Homepage from "../Pages/Homepage";

const sectionRoutes = {
  "/": "Home",
  "/about": "About",
  "/skills": "Skills",
  "/experience": "Experience",
  "/projects": "Project",
  "/contact": "Contact",
};

function Allroutes(){
    const location = useLocation();

    useEffect(() => {
      const routeSection = sectionRoutes[location.pathname];
      if (!routeSection) return;

      const frame = window.requestAnimationFrame(() => {
        if (location.pathname === "/") {
          window.scrollTo({ top: 0, behavior: "smooth" });
          return;
        }

        document.getElementById(routeSection)?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      });

      return () => window.cancelAnimationFrame(frame);
    }, [location.pathname]);

    return (
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/about" element={<Homepage />} />
        <Route path="/skills" element={<Homepage />} />
        <Route path="/experience" element={<Homepage />} />
        <Route path="/projects" element={<Homepage />} />
        <Route path="/project" element={<Homepage />} />
        <Route path="/contact" element={<Homepage />} />
        <Route path="*" element={<Homepage />} />
      </Routes>
    );
}

export default Allroutes;