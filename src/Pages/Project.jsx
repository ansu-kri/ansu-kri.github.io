
import { useState } from "react";
import { Box, Button, Image, Text } from "@chakra-ui/react";
import { BsGithub } from "react-icons/bs";
import { BiLinkExternal } from "react-icons/bi";

const projectdata = [
  {
    id: "chatty-real-time-messaging",
    name: "Chatty – Real-Time Messaging Platform",
    img: "/dashboard1.png",
    category: "Full-Stack",
    desc: "A full-stack messaging platform featuring private and group conversations, real-time communication, media sharing, and browser-based audio/video calling.",
    features: [
      "JWT Authentication & Protected Routes",
      "Real-Time Private & Group Messaging",
      "Online Presence & Typing Indicators",
      "WebRTC Audio/Video Calling",
    ],
    techstack: [
      "React",
      "TypeScript",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Redux Toolkit",
      "WebSocket",
      "WebRTC",
    ],
    livelink: "https://chat-app-theta-five-72.vercel.app",
    gitlink: "https://github.com/ansu-kri/ChatApp",
  },

  {
    id: "doctor-appointment-platform",
    name: "Doctor Appointment & Healthcare Platform",
    img: "/admin.png",
    category: "Full-Stack",
    desc: "A full-stack healthcare platform connecting patients, doctors, and administrators through role-based dashboards, appointment booking, and centralized management.",
    features: [
      "Role-Based Authentication (Patient, Doctor & Admin)",
      "Doctor Discovery & Profile Management",
      "Appointment Booking & Status Tracking",
      "Admin Dashboard & User Management",
    ],
    techstack: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Redux Toolkit",
      "RTK Query",
      "JWT",
      "Cloudinary",
    ],
    livelink: "https://doctor-web-chi.vercel.app",
    gitlink: "https://github.com/ansu-kri/doctorWeb",
  },

  {
    id: "multi-tenant-saas-invoice-platform",
    name: "Multi-Tenant SaaS Invoice & Billing Platform",
    img: "/dashboard.png",
    category: "Full-Stack",
    desc: "A SaaS billing platform enabling businesses to manage customers, generate invoices, process payments, and handle role-based business operations.",
    features: [
      "Authentication & Role-Based Access Control",
      "Multi-Tenant Business Workflows",
      "Invoice & Customer Management",
      "Razorpay Payment Integration",
    ],
    techstack: [
      "Next.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Razorpay",
    ],
    livelink: "https://invoice-saas-sand.vercel.app/login",
    gitlink: "https://github.com/ansu-kri/invoice--saas",
  },

  {
    id: "beauty-bebo-clone",
    name: "Beauty Bebo – E-Commerce Clone",
    img: "https://i.ibb.co/cDZ0bW1/Screenshot-4.png",
    category: "Frontend",
    desc: "A collaborative e-commerce frontend inspired by Beauty Bebo, featuring beauty, skincare, and wellness product browsing.",
    features: [
      "Product Browsing & Discovery",
      "Responsive E-Commerce Storefront",
      "Product-Focused UI Components",
    ],
    techstack: [
      "HTML5",
      "CSS3",
      "JavaScript",
    ],
    livelink: "https://luminous-biscuit-a0fc06.netlify.app",
    gitlink: "https://github.com/ansu-kri/half-top-1982",
  },

  {
    id: "ecommerce-frontend",
    name: "E-Commerce Storefront",
    img: "https://i.ibb.co/1sP3hpM/Screenshot-6.png",
    category: "Frontend",
    desc: "An individual e-commerce frontend built with a responsive storefront and product-focused shopping interface.",
    features: [
      "Product Catalog & Browsing",
      "Responsive Storefront Design",
      "Clean UI & Layout",
    ],
    techstack: [
      "HTML5",
      "CSS3",
      "JavaScript",
    ],
    livelink: "https://gilded-liger-113101.netlify.app",
    gitlink: "https://github.com/ansu-kri/ecommerce",
  },

  {
    id: "youtube-app",
    name: "YouTube – Video Discovery App",
    img: "https://i.ibb.co/SdD9Fqh/Screenshot-10.png",
    category: "Frontend",
    desc: "A YouTube-inspired frontend application for discovering, searching, and browsing video content.",
    features: [
      "Video Search & Discovery",
      "Video Results Display",
      "Responsive User Interface",
    ],
    techstack: [
      "HTML5",
      "CSS3",
      "JavaScript",
    ],
    livelink: "https://whimsical-strudel-88606e.netlify.app",
    gitlink: "https://github.com/ansu-kri/youtube-app",
  },
];

function ProjectFilters({ filters, activeFilter, onFilterChange }) {
  return (
    <Box
      className="project-filters"
      aria-label="Filter projects"
      role="group"
    >
      {filters.map((item) => (
        <button
          type="button"
          key={item}
          className={
            activeFilter === item
              ? "project-filter active"
              : "project-filter"
          }
          onClick={() => onFilterChange(item)}
          aria-pressed={activeFilter === item}
        >
          {item}
        </button>
      ))}
    </Box>
  );
}

function ProjectImage({ project }) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <Box className="project-image-wrap">
      {!imageFailed ? (
        <Image
          src={project.img}
          alt={`${project.name} preview`}
          loading="lazy"
          className="project-image"
          onError={() => setImageFailed(true)}
        />
      ) : (
        <Box
          className="project-image-fallback"
          role="img"
          aria-label={`${project.name} preview unavailable`}
        >
          <Text as="span" className="project-fallback-mark">
            {project.name
              .split(" ")
              .slice(0, 2)
              .map((word) => word[0])
              .join("")}
          </Text>

          <Text as="span" className="project-fallback-name">
            {project.name}
          </Text>
        </Box>
      )}

      <Text className="project-category">
        {project.category}
      </Text>
    </Box>
  );
}

function ProjectFeatures({ features }) {
  return (
    <Box className="project-features" aria-label="Key features">
      {features.slice(0, 4).map((feature) => (
        <Text as="span" key={feature}>
          {feature}
        </Text>
      ))}
    </Box>
  );
}

function TechStack({ techstack }) {
  return (
    <Box className="project-tech" aria-label="Technology stack">
      {techstack.map((tech) => (
        <Text as="span" key={tech}>
          {tech}
        </Text>
      ))}
    </Box>
  );
}

function ProjectActions({ project }) {
  return (
    <Box className="project-actions">
      {project.livelink && (
        <Button
          as="a"
          href={project.livelink}
          target="_blank"
          rel="noopener noreferrer"
          leftIcon={<BiLinkExternal />}
          className="project-live"
          aria-label={`Open live demo for ${project.name}`}
        >
          Live Demo
        </Button>
      )}

      {project.gitlink && (
        <Button
          as="a"
          href={project.gitlink}
          target="_blank"
          rel="noopener noreferrer"
          leftIcon={<BsGithub />}
          className="project-code"
          aria-label={`Open GitHub source for ${project.name}`}
        >
          GitHub Source
        </Button>
      )}
    </Box>
  );
}

function ProjectCard({ project }) {
  return (
    <Box className="project-card">
      <ProjectImage project={project} />

      <Box className="project-content">
        <Text as="h3" className="project-name">
          {project.name}
        </Text>

        <Text className="project-description">
          {project.desc}
        </Text>

        <ProjectFeatures features={project.features} />

        <TechStack techstack={project.techstack} />

        <ProjectActions project={project} />
      </Box>
    </Box>
  );
}

function Project() {
  const [filter, setFilter] = useState("All");

  const filters = ["All", "Full-Stack", "Frontend"];

  const visibleProjects =
    filter === "All"
      ? projectdata
      : projectdata.filter(
          (project) => project.category === filter
        );

  return (
    <Box id="Project" className="section-shell projects-section">
      <Box className="section-container">
        <Box className="section-heading project-heading">
          <Box className="project-heading-copy">
            <Text className="eyebrow">
              Featured Projects
            </Text>

            <Text as="h2">
              Building Real-World Applications
            </Text>

            <Text className="project-section-description">
              A selection of full-stack applications and frontend
              projects showcasing problem-solving, scalable
              development, and modern web technologies.
            </Text>
          </Box>

          <ProjectFilters
            filters={filters}
            activeFilter={filter}
            onFilterChange={setFilter}
          />
        </Box>

        <Box className="projects-grid">
          {visibleProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
            />
          ))}
        </Box>
      </Box>
    </Box>
  );
}

export default Project;
