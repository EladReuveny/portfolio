import { createFileRoute } from "@tanstack/react-router";
import { CloudUpload, Code, FolderOpen, MessagesSquare, Server, Wrench } from "lucide-react";
import { motion } from "motion/react";
import ServiceCard, { type Service } from "../../components/ServiceCard";

const services: Service[] = [
  {
    title: "Frontend Development",
    description:
      "Designing and developing modern, responsive, and accessible user interfaces with an emphasis on performance, seamless user experience, and efficient API integration.",
    img: <Code className="size-8 block mx-auto" />,
    items: [
      "TypeScript, JavaScript",
      "HTML5, CSS3",
      "React, Tailwind CSS, Next.js",
      "Server State Management (TanStack Query)",
      "Client State Management (Zustand & Jotai & Context API)",
      "Type-safe Routing (TanStack Router)",
      "Form State Management (TanStack Form) & Schema Validation (Zod)",
      "RESTful API Integration & Data Fetching Strategies",
      "Caching, Mutations & Optimistic Updates",
      "Responsive & Adaptive Design",
      "UI/UX & Accessibility Best Practices",
    ],
  },

  {
    title: "Backend Development",
    description:
      "Developing robust, secure, and scalable server-side applications and APIs that bridge frontend and backend effectively. Experienced with modern deployment, testing, and JWT-based authentication.",
    img: <Server className="size-8 block mx-auto" />,
    items: [
      "TypeScript, JavaScript, Java, C#, C, C++, Python",
      "NestJS, Express.js, Spring Boot, Node.js",
      "PostgreSQL, MySQL",
      "Drizzle ORM, TypeORM, Prisma ORM",
      "Authentication & Authorization (JWT)",
      "Database Design & Management & Caching",
      "RESTful API Architecture & Testing",
      "Containerization: Docker",
    ],
  },

  {
    title: "DevOps & Deployment",
    description:
      "Implementing efficient deployment workflows and containerization strategies to ensure scalability, reliability, and seamless integration across environments.",
    img: <CloudUpload className="size-8 block mx-auto" />,
    items: [
      "Containerization & Orchestration: Docker, Docker Compose",
      "Cloud Platforms: AWS (S3, CloudFront, Route 53, ECS, RDS, IAM, CloudWatch), Netlify, Render, Neon",
      "Version Control & Collaboration: Git & GitHub",
      "CI/CD Pipelines: GitHub Actions",
    ],
  },

  {
    title: "Tools & Environment",
    description:
      "Technologies and platforms that streamline collaboration, enhance automation, and maintain code quality across the development lifecycle.",
    img: <Wrench className="size-8 block mx-auto" />,
    items: [
      "Version Control: Git & GitHub",
      "API Testing & Documentation: Postman, Swagger",
      "UI Collaboration: Figma",
      "Development Tools: VS Code, IntelliJ IDEA",
      "Operating Systems: Linux",
    ],
  },

  {
    title: "Personal & Soft Skills",
    description:
      "Soft skills that complement my technical expertise, fostering strong collaboration, adaptability, and continuous growth in dynamic environments.",
    img: <MessagesSquare className="size-8 block mx-auto" />,
    items: [
      "Problem-Solving",
      "Teamwork & Collaboration",
      "Adaptability & Open-Mindedness",
      "Self-Motivation & Independence",
      "Time Management",
      "Continuous Learning",
    ],
  },
];

export const Route = createFileRoute("/services/")({
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <motion.section
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="px-2"
    >
      <header>
        <h1 className="text-4xl font-bold text-center py-2 border-y-2 border-(--primary-color)">
          <FolderOpen className="inline size-8 mr-2" /> Services
        </h1>
      </header>

      <main className="mt-5">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: {
                delayChildren: 0.4,
                staggerChildren: 0.8,
              },
            },
          }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {services.map((service, i) => (
            <ServiceCard key={`service-card-${i}`} service={service} />
          ))}
        </motion.div>
      </main>
    </motion.section>
  );
}
