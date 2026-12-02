"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
    FiExternalLink,
    FiGithub,
    FiClock,
    FiCheckCircle,
    FiArrowRight,
    FiTerminal,
    FiServer
} from "react-icons/fi";
import { HiSparkles } from "react-icons/hi2";

interface ProjectItem {
    id: string;
    title: string;
    category: "Full-Stack" | "Backend / API" | "Frontend Architecture";
    status: "Completed" | "Pipeline" | "Updating";
    image?: string;
    description: string;
    architectureHighlights: string[];
    techStack: string[];
    liveUrl?: string;
    frontendUrl?: string;
    backendUrl?: string;
}

const projectsData: ProjectItem[] = [
    {
        id: "power-mgmt-engine",
        title: "Load Shedding & Power Management System",
        category: "Full-Stack",
        status: "Completed",
        image: "/assets/image1.png",
        description:
            "An automated full-stack grid load-shedding and power management system built to handle concurrent schedule allocations, real-time alert dispatching, and usage analytics.",
        architectureHighlights: [
            "Optimized relational PostgreSQL models with Prisma ORM",
            "Redis in-memory caching to eliminate redundant database hits",
            "Robust REST APIs with role-based JWT authentication"
        ],
        techStack: ["Next.js", "Node.js", "Express", "Prisma", "PostgreSQL", "Redis"],
        liveUrl: "https://load-shedding-client.vercel.app/",
        frontendUrl: "https://github.com/rashidaakther74/assignment-7-load-shedding-frontend",
        backendUrl: "https://github.com/rashidaakther74/assignment-6-load-shedding-backend"
    },
    {
        id: "job-circular-platform",
        title: "Job Circular & Recruitment Portal",
        category: "Full-Stack",
        status: "Updating",
        image: "/assets/image4.png",
        description:
            "A full-stack job circular and application platform with structured job listings, taxonomy/filtering workflows, and frontend deployed live while backend updates are being finalized.",
        architectureHighlights: [
            "Full frontend experience completed and deployed live on Vercel",
            "Structured schema and data workflows designed with Prisma",
            "Backend endpoints under refinement for upcoming full integration"
        ],
        techStack: ["Next.js", "TypeScript", "Prisma", "Tailwind CSS"],
        liveUrl: "https://job-circular-frontend.vercel.app/",
        frontendUrl: "https://github.com/rashidaakther74/job-circular-frontend",
        backendUrl: "#"
    },
    {
        id: "rentnest-platform",
        title: "RentNest — Rental & Property Booking Platform",
        category: "Full-Stack",
        status: "Completed",
        image: "/assets/image2.png",
        description:
            "A complete full-stack rental and booking platform featuring property listings, search and filtering, user authentication, and end-to-end client-server workflows.",
        architectureHighlights: [
            "Full frontend and backend integration with structured API endpoints",
            "Role-based access and session/token authentication flows",
            "Responsive UI built for smooth browsing across mobile and desktop"
        ],
        techStack: ["Next.js", "TypeScript", "Node.js", "Express", "PostgreSQL"],
        liveUrl: "https://rentnest-client-ten.vercel.app/",
        frontendUrl: "https://github.com/rashidaakther74/Assignment-4-Rentnest-Frontend",
        backendUrl: "https://github.com/rashidaakther74/rentnest-server2"
    },
    {
        id: "movie-explorer",
        title: "Movie Explorer & Media Discovery Portal",
        category: "Frontend Architecture",
        status: "Completed",
        image: "/assets/image3.png",
        description:
            "A frontend-focused media discovery application built with React, featuring live search, dynamic API data fetching, and responsive card layouts.",
        architectureHighlights: [
            "Clean frontend state and API integration without backend dependency",
            "Responsive layout with smooth navigation and interactive UI states",
            "Modular component structure for maintainable frontend code"
        ],
        techStack: ["React", "JavaScript", "Tailwind CSS", "REST API"],
        liveUrl: "https://movie-explorer-sandy-pi.vercel.app/",
        frontendUrl: "https://github.com/rashidaakther74/foundation-program-assignment-2"
    },
    {
        id: "healthcare-system",
        title: "Smart Healthcare Management System",
        category: "Full-Stack",
        status: "Updating",
        description:
            "An actively developed full-stack healthcare platform engineered with bKash payment integration, OTP verification, Redis caching, and PostgreSQL data persistence.",
        architectureHighlights: [
            "bKash payment gateway flow and OTP verification for secure user actions",
            "Redis caching for fast lookups and PostgreSQL for relational medical/booking data",
            "Full-stack architecture under active development"
        ],
        techStack: ["Next.js", "TypeScript", "Node.js", "PostgreSQL", "Redis", "bKash", "OTP"],
        liveUrl: "#",
        frontendUrl: "#",
        backendUrl: "#"
    }
];

const categories = ["All", "Full-Stack", "Backend / API", "Frontend Architecture"] as const;

export default function ProjectsPage() {
    const [activeFilter, setActiveFilter] = useState<string>("All");

    const filteredProjects =
        activeFilter === "All"
            ? projectsData
            : projectsData.filter((p) => p.category === activeFilter);

    return (
        <main
            className="w-full min-h-screen bg-[#070b14] text-slate-100
      pt-24 sm:pt-32 pb-24 overflow-x-hidden
      selection:bg-teal-500/30 selection:text-teal-300"
        >
            {/* Background Ambient Lights */}
            <div
                className="fixed top-24 left-1/4 w-[500px] h-[350px]
        bg-teal-500/5 blur-[170px] pointer-events-none rounded-full"
            />
            <div
                className="fixed bottom-20 right-1/4 w-[450px] h-[350px]
        bg-indigo-500/5 blur-[170px] pointer-events-none rounded-full"
            />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                {/* Section Header */}
                <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
                    <div
                        className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full
            border border-teal-500/20 bg-teal-950/40 text-teal-300
            text-xs font-mono uppercase tracking-widest mb-3 backdrop-blur-md"
                    >
                        <HiSparkles className="w-3.5 h-3.5 text-teal-400" />
                        <span>Engineering Showcase</span>
                    </div>

                    <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white mb-4">
                        Featured Works & <br className="hidden sm:inline" />
                        <span
                            className="text-transparent bg-clip-text
              bg-gradient-to-r from-teal-300 via-emerald-400 to-cyan-300"
                        >
                            Architectural Systems
                        </span>
                    </h1>

                    <p className="text-xs sm:text-sm text-slate-400 max-w-xl mx-auto leading-relaxed">
                        A curated collection of full-stack platforms, scalable REST APIs,
                        and database-driven web systems built with modern engineering standards.
                    </p>
                </div>

                {/* Category Filter Tabs */}
                <div className="flex flex-wrap items-center justify-center gap-2 mb-12 sm:mb-16">
                    {categories.map((cat, idx) => (
                        <button
                            key={idx}
                            onClick={() => setActiveFilter(cat)}
                            className={`px-4 py-2 rounded-xl text-xs font-mono transition-all duration-200 border ${activeFilter === cat
                                    ? "bg-teal-400 text-slate-950 font-bold border-teal-300 shadow-md shadow-teal-500/20 scale-105"
                                    : "bg-slate-900/60 text-slate-400 border-slate-800 hover:text-white hover:border-slate-700"
                                }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                {/* Projects Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10">
                    {filteredProjects.map((project) => (
                        <div
                            key={project.id}
                            className="group rounded-3xl border border-slate-800/80
              bg-slate-900/40 backdrop-blur-xl overflow-hidden
              hover:border-teal-500/40 transition-all duration-300
              shadow-xl flex flex-col justify-between"
                        >
                            <div>
                                {/* Responsive Project Image Preview Area */}
                                <div className="relative w-full aspect-video sm:h-64 bg-slate-950 border-b border-slate-800 overflow-hidden">
                                    <div
                                        className="absolute inset-0 bg-[size:24px_24px]
                    bg-[linear-gradient(to_right,#1f293718_1px,transparent_1px),linear-gradient(to_bottom,#1f293718_1px,transparent_1px)]"
                                    />
                                    {project.image && (
                                        <Image
                                            src={project.image}
                                            alt={project.title}
                                            fill
                                            sizes="(max-width: 1024px) 100vw, 50vw"
                                            className="object-cover object-top group-hover:scale-105 transition-transform duration-500 ease-out"
                                        />
                                    )}
                                    <div
                                        className="absolute inset-0 pointer-events-none
                    bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-slate-950/40"
                                    />

                                    {/* Status Badge */}
                                    <div className="absolute top-4 right-4 z-20">
                                        {project.status === "Completed" && (
                                            <span
                                                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full
                        text-[11px] font-mono font-semibold bg-emerald-950/85
                        backdrop-blur-md border border-emerald-500/30 text-emerald-300 shadow-lg"
                                            >
                                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                                                Live Prototype Ready
                                            </span>
                                        )}
                                        {project.status === "Updating" && (
                                            <span
                                                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full
                        text-[11px] font-mono font-semibold bg-amber-950/85
                        backdrop-blur-md border border-amber-500/30 text-amber-300 shadow-lg"
                                            >
                                                <FiClock className="text-xs" />
                                                Backend Sync in Progress
                                            </span>
                                        )}
                                        {project.status === "Pipeline" && (
                                            <span
                                                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full
                        text-[11px] font-mono font-semibold bg-cyan-950/85
                        backdrop-blur-md border border-cyan-500/30 text-cyan-300 shadow-lg"
                                            >
                                                <FiTerminal className="text-xs" />
                                                In Active Pipeline
                                            </span>
                                        )}
                                    </div>
                                </div>

                                {/* Project Details Content */}
                                <div className="p-6 sm:p-8">
                                    <div className="flex items-center gap-2 text-xs font-mono text-teal-400 mb-2">
                                        <FiTerminal />
                                        <span>{project.category}</span>
                                    </div>

                                    <h2 className="text-xl sm:text-2xl font-bold text-white group-hover:text-teal-300 transition-colors mb-3">
                                        {project.title}
                                    </h2>

                                    <p className="text-xs sm:text-sm text-slate-400 leading-relaxed mb-6 font-normal">
                                        {project.description}
                                    </p>

                                    {/* Architecture Highlights */}
                                    <div className="space-y-2 mb-6 pt-4 border-t border-slate-800/80">
                                        <span className="text-xs font-mono uppercase tracking-wider text-slate-500 block mb-2 font-bold">
                                            Architectural Highlights:
                                        </span>
                                        {project.architectureHighlights.map((highlight, hIdx) => (
                                            <div
                                                key={hIdx}
                                                className="flex items-start gap-2 text-xs text-slate-300 leading-normal"
                                            >
                                                <FiCheckCircle className="text-teal-400 text-xs mt-0.5 flex-shrink-0" />
                                                <span>{highlight}</span>
                                            </div>
                                        ))}
                                    </div>

                                    {/* Tech Stack Badges */}
                                    <div className="flex flex-wrap gap-2 pt-2">
                                        {project.techStack.map((tech, tIdx) => (
                                            <span
                                                key={tIdx}
                                                className="text-[11px] font-mono text-slate-300
                        bg-slate-950 px-2.5 py-1 rounded-lg border border-slate-800"
                                            >
                                                {tech}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            {/* Action Buttons */}
                            <div className="p-6 sm:p-8 pt-4 flex flex-wrap items-center justify-between gap-2.5 border-t border-slate-800/60 mt-4">
                                <a
                                    href={project.liveUrl}
                                    target={project.liveUrl !== "#" ? "_blank" : undefined}
                                    rel="noopener noreferrer"
                                    className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl
                    text-xs font-mono font-bold tracking-wider uppercase transition-all ${project.liveUrl !== "#"
                                            ? "bg-teal-400 hover:bg-teal-300 text-slate-950 shadow-md shadow-teal-500/20 active:scale-95"
                                            : "bg-slate-800/80 text-slate-500 cursor-not-allowed border border-slate-700/50"
                                        }`}
                                >
                                    <span>
                                        {project.liveUrl === "#" ? "Link Coming Soon" : "Live Demo"}
                                    </span>
                                    <FiExternalLink className="text-xs" />
                                </a>

                                <div className="flex items-center gap-2">
                                    {project.frontendUrl && (
                                        <a
                                            href={project.frontendUrl}
                                            target={project.frontendUrl !== "#" ? "_blank" : undefined}
                                            rel="noopener noreferrer"
                                            className={`inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl
                        border text-xs font-mono transition-all ${project.frontendUrl !== "#"
                                                    ? "border-slate-700 hover:border-teal-400 text-slate-300 hover:text-white bg-slate-950"
                                                    : "border-slate-800 text-slate-600 cursor-not-allowed bg-slate-950/40"
                                                }`}
                                        >
                                            <FiGithub className="text-xs" />
                                            <span>Frontend</span>
                                        </a>
                                    )}

                                    {project.backendUrl && (
                                        <a
                                            href={project.backendUrl}
                                            target={project.backendUrl !== "#" ? "_blank" : undefined}
                                            rel="noopener noreferrer"
                                            className={`inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl
                        border text-xs font-mono transition-all ${project.backendUrl !== "#"
                                                    ? "border-slate-700 hover:border-teal-400 text-slate-300 hover:text-white bg-slate-950"
                                                    : "border-slate-800 text-slate-600 cursor-not-allowed bg-slate-950/40"
                                                }`}
                                        >
                                            <FiServer className="text-xs" />
                                            <span>Backend</span>
                                        </a>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Bottom Callout */}
                <div
                    className="mt-16 sm:mt-20 rounded-3xl border border-slate-800
          bg-gradient-to-r from-slate-950 via-slate-900/90 to-slate-950
          p-8 sm:p-12 text-center max-w-4xl mx-auto shadow-2xl relative overflow-hidden"
                >
                    <div
                        className="absolute top-0 right-0 w-64 h-64 bg-teal-500/10
            blur-3xl pointer-events-none rounded-full"
                    />

                    <h3 className="text-xl sm:text-3xl font-extrabold text-white mb-3">
                        More systems in local development
                    </h3>

                    <p className="text-xs sm:text-sm text-slate-400 max-w-lg mx-auto mb-6">
                        Currently refining multiple full-stack codebases with Next.js 15,
                        Prisma migrations, and Dockerized microservices.
                    </p>

                    <Link
                        href="/contact"
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-xl
            bg-gradient-to-r from-teal-400 to-emerald-400
            hover:from-teal-300 hover:to-emerald-300
            text-slate-950 font-bold text-xs uppercase tracking-wider
            transition-all shadow-md shadow-teal-500/25 active:scale-95"
                    >
                        <span>Discuss Architecture or Roles</span>
                        <FiArrowRight className="text-xs" />
                    </Link>
                </div>
            </div>
        </main>
    );
}