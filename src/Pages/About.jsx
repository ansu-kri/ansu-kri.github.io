import { Box, Text } from "@chakra-ui/react";


function About() {
  const highlights = [
    ["Component Architecture", "Reusable, maintainable React component systems"],
    ["State Management", "Redux Toolkit and RTK Query for predictable data flows"],
    ["API Integration", "REST API integration across responsive application flows"],
    ["Full-Stack Delivery", "Node.js, Express.js, MongoDB and authentication"],
  ];

  return (
    <Box id="About" className="section-shell about-section">
      <Box className="section-container about-grid">
        <Box className="about-copy">
          <Text className="eyebrow">About Me</Text>
          <Text as="h2" className="section-title">Building thoughtful, scalable digital products</Text>
          <Text className="about-paragraph">
            Software developer with 3.5+ years of experience building responsive web applications using
            React.js, Next.js and JavaScript. I focus on reusable component architecture, clear state
            management and reliable integration with backend APIs.
          </Text>
          <Text className="about-paragraph">
            My recent work includes a multi-tenant SaaS invoice and billing platform with authentication,
            role-based access control and payment workflows. I enjoy turning complex product requirements
            into accessible, maintainable interfaces.
          </Text>
        </Box>
        <Box className="about-highlights">
          {highlights.map(([title, text], index) => (
            <Box className="highlight-card" key={title}>
              <Text className="highlight-number">0{index + 1}</Text>
              <Box>
                <Text className="highlight-title">{title}</Text>
                <Text className="highlight-text">{text}</Text>
              </Box>
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  );
}

export default About;