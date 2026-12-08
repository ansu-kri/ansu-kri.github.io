import { Box, Image, Text } from "@chakra-ui/react";

const skillGroups = [
  {
    title: "Frontend Development",
    items: [
      ["React.js", "react"], ["Next.js", "nextdotjs"], ["JavaScript", "javascript"],
      ["TypeScript", "typescript"], ["Redux Toolkit", "redux"], ["HTML5", "html5"],
      ["CSS3", "css3"], ["Tailwind CSS", "tailwindcss"], ["Material UI", "mui"],
    ],
  },
  {
    title: "Backend Development",
    items: [
      ["Node.js", "nodedotjs"], ["Express.js", "express"], ["REST APIs", "postman"],
      ["JWT Authentication", "auth0"], ["Role-Based Access", "openapiinitiative"],
    ],
  },
  {
    title: "Database",
    items: [["MongoDB", "mongodb"], ["SQL", "mysql"]],
  },
  {
    title: "DevOps & Deployment",
    items: [["Docker", "docker"], ["Nginx", "nginx"], ["Vercel", "vercel"], ["Render", "render"]],
  },
  {
    title: "Tools",
    items: [["Git", "git"], ["GitHub", "github"], ["Postman", "postman"], ["VS Code", "visualstudiocode"], ["npm", "npm"]],
  },
];

function Skills() {
  return (
    <Box id="Skills" className="section-shell skills-section">
      <Box className="section-container">
        <Box className="section-heading">
          <Text className="eyebrow">Technical Skills</Text>
          <Text as="h2">A practical, product-focused technology stack</Text>
        </Box>
        <Box className="skills-layout">
          {skillGroups.map((group) => (
            <Box className="skill-group" key={group.title}>
              <Text className="skill-group-title">{group.title}</Text>
              <Box className="skill-grid">
                {group.items.map(([name, icon]) => (
                  <Box className="skill-card" key={name}>
                    <Image
                      src={`https://cdn.simpleicons.org/${icon}/8B9AFA`}
                      alt=""
                      loading="lazy"
                      className="skill-icon"
                    />
                    <Text>{name}</Text>
                  </Box>
                ))}
              </Box>
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  );
}

export default Skills;
