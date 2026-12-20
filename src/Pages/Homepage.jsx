import { DownloadIcon } from "@chakra-ui/icons";
import { Box, Button, IconButton, Image, Text } from "@chakra-ui/react";
import { FaArrowUp } from "react-icons/fa";
import Typewriter from "typewriter-effect";
import About from "./About";
import Calender from "./Calender";
import Contacts from "./Contact";
import Project from "./Project";
import Skills from "./Skillls";
import Experience from "./Experience";
import { AiOutlineGithub, AiOutlineLinkedin } from "react-icons/ai";
import { useEffect, useState } from "react";
import "../Pages/Page.css";

function Homepage() {
  const [showTop, setShowTop] = useState(false);
  const [imageFailed, setImageFailed] = useState(false);

  useEffect(() => {
    const handleScroll = () => setShowTop(window.scrollY > 600);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <Box className="portfolio-page">
      <Box id="Home" className="hero-section">
        <Box className="hero-grid">
          <Box className="hero-copy">
            <Text className="hero-kicker">Hello, I'm</Text>
            <Text as="h1" className="hero-name">Ansu Kumari</Text>
            <Text as="h2" className="hero-title">Full-Stack Developer | React.js &amp; Next.js Specialist</Text>
            <Box className="hero-typewriter" aria-live="polite">
              <Typewriter options={{
                strings: ["Building scalable web applications", "Crafting responsive user experiences", "Integrating reliable REST APIs"],
                autoStart: true,
                loop: true,
                deleteSpeed: 45,
              }} />
            </Box>
            <Text className="hero-description">
              I build maintainable, product-focused web applications with React, Next.js,
              and modern backend technologies for teams that value quality engineering.
            </Text>
            <Box className="hero-actions">
              <Button as="a" href="#Project" className="primary-button">View My Projects</Button>
              <Button as="a" href="https://drive.google.com/uc?export=download&id=1iQDQ1Dyqdb1lnIUnGZc98-Zrtr5KRRZK" 
              target="_blank" rel="noreferrer" leftIcon={<DownloadIcon />} className="secondary-button">Download Resume</Button>
              <Button as="a" href="#Contact" className="text-button">Contact Me</Button>
            </Box>
            <Box className="hero-socials">
              <a href="https://github.com/ansu-kri" target="_blank" rel="noreferrer" aria-label="GitHub profile"><AiOutlineGithub /></a>
              <a href="https://www.linkedin.com/in/iamansu/" target="_blank" rel="noreferrer" aria-label="LinkedIn profile"><AiOutlineLinkedin /></a>
            </Box>
          </Box>
          <Box className="hero-visual">
            <Box className="hero-image-frame">
              {imageFailed ? (
                <Box className="hero-image-fallback" role="img" aria-label="Profile photo unavailable">
                  AK
                </Box>
              ) : (
                <Image
                  src={`${process.env.PUBLIC_URL}/profile.jpg`}
                  alt="Ansu Kumari, full-stack developer"
                  className="hero-image"
                  onError={() => setImageFailed(true)}
                />
              )}
            </Box>
          </Box>
        </Box>
      </Box>
      <About />
      <Skills />
      <Experience />
      <Project />
      <Calender />
      <Contacts />
      {showTop && (
        <IconButton
          aria-label="Back to top"
          icon={<FaArrowUp />}
          className="back-to-top"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        />
      )}
    </Box>
  );
}

export default Homepage;

// {darkTheme==="dark"? "white" : "#13022c"}