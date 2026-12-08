import { Box, Text } from "@chakra-ui/react";

function Experience() {
  const highlights = [
    {
      label: "Product Engineering",
      text: "Building responsive, user-focused web applications with React.js and Next.js.",
    },
    {
      label: "Frontend Architecture",
      text: "Creating reusable components and maintainable state management with Redux Toolkit.",
    },
    {
      label: "Full-Stack Delivery",
      text: "Integrating REST APIs and building application flows with Node.js, Express.js and MongoDB.",
    },
  ];

  return (
    <Box id="Experience" className="section-shell experience-section">
      <Box className="section-container">
        <Box className="section-heading">
          <Text className="eyebrow">Experience</Text>
          <Text as="h2">Engineering experience, grounded in real projects</Text>
        </Box>
        <Box className="experience-layout">
          <Box className="experience-summary">
            <Text className="experience-years">3.5+</Text>
            <Text className="experience-years-label">years of software development experience</Text>
            <Text className="experience-copy">
              My focus is frontend and full-stack web development, from accessible
              interfaces through API integration and backend workflows.
            </Text>
          </Box>
          <Box className="experience-list">
            {highlights.map((item, index) => (
              <Box className="experience-item" key={item.label}>
                <Text className="experience-index">0{index + 1}</Text>
                <Box>
                  <Text className="experience-title">{item.label}</Text>
                  <Text className="experience-text">{item.text}</Text>
                </Box>
              </Box>
            ))}
          </Box>
        </Box>
      </Box>
    </Box>
  );
}

export default Experience;
