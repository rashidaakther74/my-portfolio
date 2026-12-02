"use client";

const Experience = () => {
  return (
    <section
      id="experience"
      className="py-20 bg-[#070b14] text-slate-100 relative overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        {/* Section Title */}
        <h2 className="text-4xl md:text-5xl font-bold text-white text-center mb-20">
          My{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-300 via-emerald-400 to-cyan-300">
            Experience
          </span>
        </h2>

        {/* Timeline */}
        <div className="relative border-l-2 border-teal-500/50 pl-12 space-y-16">
          {/* Timeline Item 1: Masters IT */}
          <div className="relative">
            {/* Dot */}
            <div className="absolute -left-[57px] top-1.5 w-5 h-5 bg-teal-400 rounded-full border-4 border-[#070b14] shadow-md shadow-teal-500/30" />

            {/* Content */}
            <h3 className="text-2xl font-semibold text-teal-300 mb-1">
              Full-Stack Web Development Trainee — Mastrus IT
            </h3>
            <p className="text-emerald-400/90 font-mono text-sm mb-3">
              8th Semester Industrial Attachment (3 Months)
            </p>
            <p className="text-slate-300 leading-relaxed">
              Completed a 3-month industrial attachment focused on full-stack web
              development, building responsive interfaces and backend APIs with
              TypeScript, React, Next.js, Node.js, Express, Prisma ORM, and
              PostgreSQL/MongoDB. Practiced end-to-end feature implementation,
              database modeling, and deployment workflows.
            </p>
          </div>

          {/* Timeline Item 2 */}
          <div className="relative">
            <div className="absolute -left-[57px] top-1.5 w-5 h-5 bg-emerald-400 rounded-full border-4 border-[#070b14] shadow-md shadow-emerald-500/30" />

            <h3 className="text-2xl font-semibold text-teal-300 mb-1">
              Full-Stack & UI Builder (Academic & Personal Projects)
            </h3>
            <p className="text-emerald-400/90 font-mono text-sm mb-3">
              Diploma Engineering Journey
            </p>
            <p className="text-slate-300 leading-relaxed">
              Built practical full-stack web systems, REST APIs, and mobile/web
              interfaces with attention to clean architecture, responsive layouts,
              and usability.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;