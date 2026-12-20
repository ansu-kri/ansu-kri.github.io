import { useState } from "react";
import { Box, Button, Image, Text } from "@chakra-ui/react";
import { BsGithub } from "react-icons/bs";
import { BiLinkExternal } from "react-icons/bi";

const projectdata = [

{
  id: "doctor-appointment-platform",
  name: "Doctor Appointment & Healthcare Management Platform",
  img: "/admin.png",
  category: "Full-Stack",
  problem:
    "Healthcare appointment management often involves disconnected workflows for patients, doctors, and administrators, making appointment scheduling and profile management difficult.",
  desc:
    "A full-stack healthcare appointment platform that connects patients, doctors, and administrators through role-based dashboards. Patients can discover doctors and manage appointments, doctors can manage their professional profiles, and administrators can oversee users, appointments, and healthcare services.",

  features: [
    "Role-Based Authentication (Patient, Doctor & Admin)",
    "Dedicated Dashboards for Each User Role",
    "Doctor Discovery & Profile Management",
    "Appointment Booking & Management",
    "Appointment Status Tracking",
    "Admin User Management",
    "Doctor & Specialty Management",
    "Healthcare Services Management",
    "Protected Routes & JWT Authentication",
    "Responsive Dashboard & Navigation"
  ],

  techstack: [
    "React.js",
    "Node.js",
    "Express.js",
    "MongoDB",
    "Redux Toolkit",
    "RTK Query",
    "JWT",
    "Cloudinary"
  ],

  livelink: "https://doctor-web-chi.vercel.app",

  gitlink: "https://github.com/ansu-kri/doctorWeb",
},
  {
    id: "multi-tenant-saas-invoice-platform",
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
    id: "beauty-bebo-clone",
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
    id: "ecommerce-frontend",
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
    id: "youtube-app",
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

function ProjectFilters({ filters, activeFilter, onFilterChange }) {
  return (
    <Box className="project-filters" aria-label="Filter projects" role="group">
      {filters.map((item) => (
        <button
          type="button"
          key={item}
          className={activeFilter === item ? "project-filter active" : "project-filter"}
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
        <Box className="project-image-fallback" role="img" aria-label={`${project.name} preview unavailable`}>
          <Text as="span" className="project-fallback-mark">
            {project.name
              .split(" ")
              .slice(0, 2)
              .map((word) => word[0])
              .join("")}
          </Text>
          <Text as="span" className="project-fallback-name">{project.name}</Text>
        </Box>
      )}
      <Text className="project-category">{project.category}</Text>
    </Box>
  );
}

function ProjectFeatures({ features }) {
  return (
    <Box className="project-features" aria-label="Key features">
      {features.slice(0, 4).map((feature) => (
        <Text as="span" key={feature}>{feature}</Text>
      ))}
    </Box>
  );
}

function TechStack({ techstack }) {
  return (
    <Box className="project-tech" aria-label="Technology stack">
      {techstack.map((tech) => (
        <Text as="span" key={tech}>{tech}</Text>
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
          aria-label={`Open live demo for ${project.name} in a new tab`}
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
          aria-label={`Open GitHub source for ${project.name} in a new tab`}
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
        <Text as="h3" className="project-name">{project.name}</Text>
        <Text className="project-description">{project.desc}</Text>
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
  const visibleProjects = filter === "All" ? projectdata : projectdata.filter((project) => project.category === filter);

  return (
    <Box id="Project" className="section-shell projects-section">
      <Box className="section-container">
        <Box className="section-heading project-heading">
          <Box className="project-heading-copy">
            <Text className="eyebrow">Featured Projects</Text>
            <Text as="h2">Building Real-World Applications</Text>
            <Text className="project-section-description">
              Explore full-stack applications and frontend projects demonstrating practical problem-solving, modern technologies, and real-world development workflows.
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
            <ProjectCard key={project.id} project={project} />
          ))}
        </Box>
      </Box>
    </Box>
  );
}

export default Project;
