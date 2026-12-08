import { useState } from "react";
import { Box, Button, Image, Text } from "@chakra-ui/react";
import { BsGithub } from "react-icons/bs";
import { BiLinkExternal } from "react-icons/bi";

const projectdata = [
  {
    name: "Multi-Tenant SaaS Invoice & Billing Platform",
    img: "/dashboard.png",
    category: "Full-Stack",
    problem: "Helps businesses manage customer billing, invoices and payments in a multi-tenant environment.",
    desc: "A full-stack SaaS platform for creating invoices, managing customers and tracking payment activity.",
    features: ["Authentication", "Role-based access", "Admin and staff workflows", "Invoice management", "Razorpay integration"],
    techstack: ["Next.js", "Node.js", "Express.js", "MongoDB", "Razorpay"],
    livelink: "https://invoice-saas-sand.vercel.app/login",
    gitlink: "https://github.com/ansu-kri/invoice--saas",
  },
  {
    name: "Beauty-Bebo Clone",
    img: "https://i.ibb.co/cDZ0bW1/Screenshot-4.png",
    category: "Frontend",
    problem: "Recreates a beauty e-commerce browsing and shopping experience.",
    desc: "A collaborative frontend clone for exploring beauty, skincare and wellness products.",
    features: ["Product browsing", "Responsive storefront", "Shopping interface"],
    techstack: ["HTML", "CSS", "JavaScript"],
    livelink: "https://luminous-biscuit-a0fc06.netlify.app",
    gitlink: "https://github.com/ansu-kri/half-top-1982",
  },
  {
    name: "E-Commerce Frontend",
    img: "https://i.ibb.co/1sP3hpM/Screenshot-6.png",
    category: "Frontend",
    problem: "Presents cosmetics and skincare products through a polished storefront.",
    desc: "An individual e-commerce frontend completed over five days.",
    features: ["Product catalog", "Responsive layout", "Brand-focused UI"],
    techstack: ["HTML", "CSS", "JavaScript"],
    livelink: "https://gilded-liger-113101.netlify.app",
    gitlink: "https://github.com/ansu-kri/ecommerce",
  },
  {
    name: "YouTube App",
    img: "https://i.ibb.co/SdD9Fqh/Screenshot-10.png",
    category: "Frontend",
    problem: "Provides a simplified interface for discovering videos and search results.",
    desc: "A YouTube-inspired application built for searching and browsing media.",
    features: ["Search experience", "Video results", "Responsive interface"],
    techstack: ["HTML", "CSS", "JavaScript"],
    livelink: "https://whimsical-strudel-88606e.netlify.app/",
    gitlink: "https://github.com/ansu-kri/youtube-app",
  },
];

function Project() {
  const [filter, setFilter] = useState("All");
  const filters = ["All", "Full-Stack", "Frontend"];
  const visibleProjects = filter === "All" ? projectdata : projectdata.filter((project) => project.category === filter);

  return (
    <Box id="Project" className="section-shell projects-section">
      <Box className="section-container">
        <Box className="section-heading project-heading">
          <Box>
            <Text className="eyebrow">Featured Projects</Text>
            <Text as="h2">Selected work and implemented functionality</Text>
          </Box>
          <Box className="project-filters" aria-label="Filter projects">
            {filters.map((item) => (
              <button
                type="button"
                key={item}
                className={filter === item ? "project-filter active" : "project-filter"}
                onClick={() => setFilter(item)}
              >
                {item}
              </button>
            ))}
          </Box>
        </Box>
        <Box className="projects-grid">
          {visibleProjects.map((project) => (
            <Box className="project-card" key={project.name}>
              <Box className="project-image-wrap">
                <Image src={project.img} alt={`${project.name} preview`} loading="lazy" className="project-image" />
                <Text className="project-category">{project.category}</Text>
              </Box>
              <Box className="project-content">
                <Text as="h3" className="project-name">{project.name}</Text>
                <Text className="project-problem">{project.problem}</Text>
                <Text className="project-description">{project.desc}</Text>
                <Box className="project-features">
                  {project.features.map((feature) => <Text as="span" key={feature}>{feature}</Text>)}
                </Box>
                <Box className="project-tech">
                  {project.techstack.map((tech) => <Text as="span" key={tech}>{tech}</Text>)}
                </Box>
                <Box className="project-actions">
                  {project.livelink && (
                    <Button as="a" href={project.livelink} target="_blank" rel="noreferrer" leftIcon={<BiLinkExternal />} className="project-live">
                      Live Demo
                    </Button>
                  )}
                  {project.gitlink && (
                    <Button as="a" href={project.gitlink} target="_blank" rel="noreferrer" leftIcon={<BsGithub />} className="project-code">
                      Source
                    </Button>
                  )}
                </Box>
              </Box>
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  );
}

export default Project;
