"use client";
import React, { useState, useRef } from "react";
import ProjectCard from "./ProjectCard";
import ProjectTag from "./ProjectTag";
import { motion, useInView, AnimatePresence } from "framer-motion";

const projectsData = [
  {
    id: 1,
    title: "DiabMart Ecommerce App",
    category: "E-COMMERCE & RETAIL",
    highlightText: "Complete scalable mobile shopping experience",
    statusType: "live",
    statusText: "Live on Play / App Stores",
    description:
      "A full-stack Next.js + Convex trip-booking platform for northern Pakistan, featuring an interactive itinerary builder, customizable hotel/vehicle selection, and a full admin dashboard for managing packages and bookings.",
    image: "/images/projects/6.png",
    tag: ["All", "Mobile"],
    gitUrl: "https://github.com/ZA-FrontendDev",
    previewUrl:
      "https://drive.google.com/file/d/1nJCeZRse3yJcQN4kjFyHjQtqII9vQgEc/view?usp=sharing",
    technologies: [
      { name: "React Native" },
      { name: "JavaScript" },
      { name: "CSS" },
      { name: "+1" },
    ],
  },
  {
    id: 2,
    title: "DiabMart Ecommerce App",
    category: "E-COMMERCE & RETAIL",
    highlightText: "Complete scalable mobile shopping experience",
    statusType: "live",
    statusText: "Live on Play / App Stores",
    description:
      "Developed a full-featured eCommerce mobile application using React Native, where I built the complete UI and integrated RESTful APIs for dynamic product listings...",
    image: "/images/projects/6.png",
    tag: ["All", "Mobile"],
    gitUrl: "https://github.com/ZA-FrontendDev",
    previewUrl:
      "https://drive.google.com/file/d/1nJCeZRse3yJcQN4kjFyHjQtqII9vQgEc/view?usp=sharing",
    technologies: [
      { name: "React Native" },
      { name: "JavaScript" },
      { name: "CSS" },
      { name: "+1" },
    ],
  },
  {
    id: 3,
    title: "React Native Recipe App",
    category: "Recipe & Meal",
    highlightText: "Complete scalable mobile Recipe experience",
    description:
      "A full-stack recipe and meal planning application that allows users to discover, create, and manage delicious recipes with ease. Browse recipes by category, ingredients, cuisine, or dietary preferences, and save your favorite meals for quick access. Users can view detailed cooking instructions, ingredient lists, nutritional information, and recipe images. The application features a robust backend built with Node.js and PostgreSQL for secure data management and seamless API integration, while the React Native frontend delivers a smooth and responsive experience across mobile devices.",
    image: "/images/projects/8.png",
    tag: ["All", "Mobile"],
    gitUrl: "https://github.com/ZA-FrontendDev/recipe-app",
    previewUrl:
      "https://drive.google.com/file/d/1xCePk4zjEnjAhfN6cj1Nkz3McD7luAtD/view?usp=sharing",
    technologies: [
      { name: "React Native" },
      { name: "JavaScript" },
      { name: "Node js" },
      { name: "PostgreSQL" },
    ],
  },
  {
    id: 4,
    title: "React Q9 labs AI Dashboard",
    description:
      "Developed an AI-powered calling platform for sales and customer support using React and TypeScript. I designed and implemented the complete frontend UI, including agent management dashboards, prompt configuration screens, and workflow interfaces for handling AI-driven conversations. The interface was built with a focus on clean architecture, reusable components, and responsive design to ensure scalability and a smooth user experience.",
    image: "/images/projects/5.png",
    category: "AI Calling Platform",
    tag: ["All", "Web"],
    gitUrl: "https://github.com/ZA-FrontendDev",
    previewUrl: "https://ava.q9labs.ai/",
    technologies: [
      { name: "React" },
      { name: "JavaScript" },
      { name: "Tailwind" },
    ],
  },
  {
    id: 5,
    title: "React Native Job Funda App",
    description:
      "A user-friendly app designed to simplify the job search process.Browse jobs across various industries and locations. Advanced filters for job type, location with a powerful search bar to find the perfect match quickly. View detailed job descriptions, qualifications, and about company.",
    image: "/images/projects/1.png",
    tag: ["All", "Mobile"],
    gitUrl: "https://github.com/ZA-FrontendDev/Job-funda",
    previewUrl:
      "https://drive.google.com/file/d/17j75ICr_NhTnQ8gCFnU5jEMTbLAWXtmf/view?usp=sharing",
    technologies: [
      {
        name: "React",
      },
      {
        name: "JavaScript",
      },
      { name: "CSS" },
    ],
  },
  {
    id: 6,
    title: "Tuition Highway LMS App",
    description:
      "This LMS application is developed using React Native and is designed to simplify the educational experience for students and teachers.Integrated Jitsi Meet for seamless video conferencing and online classes, enabling real-time interaction between students and teachers.",
    image: "/images/projects/2.png",
    tag: ["All", "Mobile"],
    statusType: "live",
    statusText: "Live on Play / App Stores",
    gitUrl: "/",
    previewUrl: "/",
    technologies: [
      {
        name: "React",
      },
      {
        name: "JavaScript",
      },
      {
        name: "TypeScript",
      },
      {
        name: "CSS",
      },
    ],
  },
  {
    id: 7,
    title: "React Car Showcase App",
    description:
      "A modern web application for exploring cars displays a wide range of cars fetched dynamically using APIs.Filter cars by make, model, year, and price to find your ideal vehicle.Explore car specifications, features, and images in detail.Its responsive web application using React , Next and Tailwind CSS.",
    image: "/images/projects/3.png",
    tag: ["All", "Web"],
    gitUrl: "https://github.com/ZA-FrontendDev/car-showcase",
    previewUrl: "https://za-cars-showcase.vercel.app/",
    technologies: [
      {
        name: "React",
      },
      {
        name: "Next",
      },
      {
        name: "JavaScript",
      },
      {
        name: "TypeScript",
      },
      {
        name: "Tailwind",
      },
    ],
  },
  {
    id: 8,
    title: "React Gym Fitness Website",
    description:
      "A modern fitness and gym web application designed to help users achieve their health and wellness goals. Explore professional training programs, workout plans, fitness classes, and expert coaching services. Discover gym facilities, membership packages, success stories, and fitness resources in one place. Built with a responsive and engaging user interface using React, and Tailwind CSS for a seamless experience across all devices.",
    image: "/images/projects/7.png",
    tag: ["All", "Web"],
    gitUrl: "https://github.com/ZA-FrontendDev/gym-fitness",
    previewUrl: "https://gym-fitness-ashy.vercel.app/",
    technologies: [
      {
        name: "React",
      },
      {
        name: "JavaScript",
      },
      {
        name: "TypeScript",
      },
      {
        name: "Tailwind",
      },
    ],
  },
  {
    id: 9,
    title: "Next JS Invoice Generator App",
    description:
      "A web application designed for creating and managing invoices efficiently.Generate professional invoices with customizable fields.View and manage a list of created invoices for easy tracking.Users stay logged in securely using local storage for session persistence.",
    image: "/images/projects/4.png",
    tag: ["All", "Web"],
    gitUrl: "https://github.com/ZA-FrontendDev/new-invoice",
    previewUrl: "https://new-invoice-za.vercel.app/en/login",
    technologies: [
      {
        name: "React",
      },
      {
        name: "JavaScript",
      },
      {
        name: "Nextjs",
      },
      { name: "Tailwind" },
    ],
  },
];

const ProjectsSection = () => {
  const [tag, setTag] = useState("All");
  const ref = useRef(null);
  const headerRef = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const headerInView = useInView(headerRef, { once: true, margin: "-80px" });

  const handleTagChange = (newTag) => {
    setTag(newTag);
  };

  const filteredProjects = projectsData.filter((project) =>
    project.tag.includes(tag),
  );

  return (
    <section id="projects" className="py-20 md:py-28">
      <motion.div
        ref={headerRef}
        initial={{ opacity: 0, y: 30 }}
        animate={headerInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="flex items-center gap-3 mb-10"
      >
        <span className="text-pink-custom font-mono text-sm">03.</span>
        <h2 className="text-3xl sm:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-custom to-purple-custom">
          My Projects
        </h2>
        <span className="flex-1 h-px bg-gradient-to-r from-purple-custom/40 to-transparent ml-2" />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={headerInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, delay: 0.15 }}
        className="flex flex-row justify-center items-center gap-2 py-6 mb-10"
      >
        <div className="inline-flex p-1 rounded-full bg-white/[0.04] border border-white/10 backdrop-blur-md">
          <ProjectTag
            onClick={handleTagChange}
            name="All"
            isSelected={tag === "All"}
          />
          <ProjectTag
            onClick={handleTagChange}
            name="Web"
            isSelected={tag === "Web"}
          />
          <ProjectTag
            onClick={handleTagChange}
            name="Mobile"
            isSelected={tag === "Mobile"}
          />
        </div>
      </motion.div>

      <ul
        ref={ref}
        className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
      >
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project, index) => (
            <motion.li
              key={project.id}
              layout
              initial={{ opacity: 0, y: 50, scale: 0.95 }}
              animate={
                isInView
                  ? { opacity: 1, y: 0, scale: 1 }
                  : { opacity: 0, y: 50, scale: 0.95 }
              }
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              transition={{
                duration: 0.5,
                delay: isInView ? index * 0.08 : 0,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              <ProjectCard
                title={project.title}
                description={project.description}
                imgUrl={project.image}
                gitUrl={project.gitUrl}
                previewUrl={project.previewUrl}
                technologies={project.technologies}
                category={project.category}
                highlightText={project.highlightText}
                statusType={project.statusType}
                statusText={project.statusText}
              />
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </section>
  );
};

export default ProjectsSection;
