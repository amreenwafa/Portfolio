import React from "react";
import { Mail, Github, Linkedin } from "lucide-react";

export default function Portfolio() {
  const data = {
    displayName: "Amreen Wafa",
    role: "Aspiring Data Analyst",
    tagline: "Turning data into actionable insights.",
    about: `Hello! I'm Amreen Wafa, a Bachelor of Computer Applications (BCA) graduate from SKMU, passionate about Data Analytics and Artificial Intelligence. I enjoy transforming raw data into meaningful stories using Python, SQL, Excel, Power BI, Tableau, and AWS. Continuous learning, curiosity, and data storytelling are what drive me forward.`,
    skills: [
      "Python", "SQL", "Excel", "Power BI", "Tableau", "AWS", "Snowflake",
      "ETL", "EDA", "C", "JavaScript", "Data Modeling", "Generative AI",
      "Analytical Problem Solving",
    ],
    projects: [
      {
        name: "Excel-Based Interactive Dashboard",
        desc: "Created a dynamic Excel dashboard using advanced formulas, charts, and macros for real-time insights.",
        tech: "Excel, VBA, Data Visualization",
        link: "#",
      },
      {
        name: "Online Restaurant Food Management System",
        desc: "Developed a full-stack food management app with SQL database integration, role-based access, and ER diagrams.",
        tech: "HTML, CSS, SQL, ERD/DFD",
        link: "https://amreenwafa.github.io/Final-Year-Project/",
      },
    ],
    education: {
      degree: "Bachelor of Computer Applications (BCA)",
      college: "Sido Kanhu Murmu University, Jharkhand",
      year: "2023",
    },
    experience: [
      {
        title: "Intern – MCIT Institution",
        duration: "Jan 2024 – Feb 2024",
        details:
          "Worked on SDLC, coding, and Excel-based automation for reports. Assisted in requirement analysis and documentation.",
      },
      {
        title: "Freelance Project Coordinator & Tutor",
        duration: "2018 – 2024",
        details:
          "Delivered training in computer applications, guided learners through projects, and collaborated on debugging and documentation.",
      },
    ],
    contact: {
      email: "wafaamreen6@gmail.com",
      github: "https://github.com/amreenwafa",
      linkedin: "https://www.linkedin.com/in/amreen-wafa-34508724b/",
    },
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-violet-950 to-black text-violet-100 font-sans">
      <main className="max-w-5xl mx-auto p-6 lg:p-12 animate-fadeIn">
        {/* Header Section */}
        <header className="flex flex-col lg:flex-row items-center justify-between mb-10 gap-6">
          {/* Profile Image */}
          <img
            src="/amreen.jpg"
            alt="Amreen Wafa"
            className="w-32 h-32 lg:w-40 lg:h-40 rounded-full border-4 border-violet-700 shadow-lg hover:scale-105 transition-transform duration-300"
          />

          {/* Info */}
          <div className="text-center lg:text-right">
            <h1 className="text-3xl lg:text-4xl font-extrabold tracking-tight text-violet-300 transition duration-500 hover:text-violet-400">
              {data.displayName}
            </h1>
            <p className="text-sm text-violet-400 mt-1">
              {data.role} — {data.tagline}
            </p>
            <nav className="flex justify-center lg:justify-end gap-3 mt-4">
              <a
                href={data.contact.github}
                target="_blank"
                rel="noreferrer"
                className="p-2 rounded-full hover:bg-violet-800 transition-colors"
              >
                <Github size={18} />
              </a>
              <a
                href={data.contact.linkedin}
                target="_blank"
                rel="noreferrer"
                className="p-2 rounded-full hover:bg-violet-800 transition-colors"
              >
                <Linkedin size={18} />
              </a>
              <a
                href={`mailto:${data.contact.email}`}
                className="p-2 rounded-full hover:bg-violet-800 transition-colors"
              >
                <Mail size={18} />
              </a>
            </nav>
          </div>
        </header>

        {/* About Section */}
        <section className="bg-violet-950/40 backdrop-blur-md border border-violet-800 shadow-lg rounded-2xl p-8 mb-8 hover:shadow-violet-800/50 transition-all duration-500">
          <h2 className="text-xl font-semibold text-violet-200 mb-3">About</h2>
          <p className="text-violet-300 leading-relaxed">{data.about}</p>
        </section>

        {/* Main Grid */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {/* Projects & Experience */}
          <div className="col-span-2 space-y-8">
            {/* Projects */}
            <div className="bg-violet-950/40 border border-violet-800 rounded-2xl p-6 hover:bg-violet-900/50 transition duration-500">
              <h3 className="text-lg font-semibold text-violet-200 mb-3">
                Projects
              </h3>
              {data.projects.map((p) => (
                <div
                  key={p.name}
                  className="mb-4 p-4 rounded-xl border border-violet-800 bg-violet-950/60 hover:bg-violet-900/70 hover:scale-[1.01] transition-all duration-300"
                >
                  <div className="flex justify-between">
                    <h4 className="font-semibold text-violet-300">{p.name}</h4>
                    <span className="text-xs text-violet-500">{p.tech}</span>
                  </div>
                  <p className="mt-2 text-violet-300">{p.desc}</p>
                  <a
                    href={p.link}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-block mt-3 text-sm font-medium text-violet-400 underline hover:text-violet-300"
                  >
                    View Project
                  </a>
                </div>
              ))}
            </div>

            {/* Experience */}
            <div className="bg-violet-950/40 border border-violet-800 rounded-2xl p-6 hover:bg-violet-900/50 transition duration-500">
              <h3 className="text-lg font-semibold text-violet-200 mb-3">
                Experience
              </h3>
              {data.experience.map((exp) => (
                <div
                  key={exp.title}
                  className="mb-3 p-4 rounded-xl border border-violet-800 bg-violet-950/60 hover:bg-violet-900/70 hover:scale-[1.01] transition-all duration-300"
                >
                  <p className="font-semibold text-violet-300">{exp.title}</p>
                  <p className="text-xs text-violet-500 mb-1">
                    {exp.duration}
                  </p>
                  <p className="text-violet-300 text-sm">{exp.details}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <aside className="bg-violet-950/40 border border-violet-800 rounded-2xl p-6 hover:bg-violet-900/50 transition duration-500">
            {/* Skills */}
            <div>
              <h3 className="text-lg font-semibold text-violet-200 mb-3">
                Skills
              </h3>
              <ul className="grid grid-cols-2 gap-2">
                {data.skills.map((s) => (
                  <li
                    key={s}
                    className="text-sm px-3 py-2 rounded-lg bg-violet-900/40 border border-violet-800 text-violet-200 text-center hover:bg-violet-800/50 transition"
                  >
                    {s}
                  </li>
                ))}
              </ul>
            </div>

            {/* Education */}
            <div className="mt-6">
              <h3 className="text-lg font-semibold text-violet-200 mb-2">
                Education
              </h3>
              <div className="p-4 rounded-xl border border-violet-800 bg-violet-950/50">
                <p className="font-semibold text-violet-300">
                  {data.education.degree}
                </p>
                <p className="text-sm text-violet-400">
                  {data.education.college}
                </p>
                <p className="text-xs text-violet-500">
                  Class of {data.education.year}
                </p>
              </div>
            </div>

            {/* Contact */}
            <div className="mt-6">
              <h3 className="text-lg font-semibold text-violet-200 mb-2">
                Contact
              </h3>
              <p className="text-sm text-violet-300">
                Email:{" "}
                <a
                  href={`mailto:${data.contact.email}`}
                  className="underline text-violet-400 hover:text-violet-300"
                >
                  {data.contact.email}
                </a>
              </p>
              <p className="text-sm text-violet-300 mt-2">
                GitHub:{" "}
                <a
                  href={data.contact.github}
                  target="_blank"
                  rel="noreferrer"
                  className="underline text-violet-400 hover:text-violet-300"
                >
                  {data.contact.github}
                </a>
              </p>
              <p className="text-sm text-violet-300 mt-2">
                LinkedIn:{" "}
                <a
                  href={data.contact.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="underline text-violet-400 hover:text-violet-300"
                >
                  {data.contact.linkedin}
                </a>
              </p>
            </div>

            {/* Button */}
            <div className="mt-6 text-center">
              <button
                onClick={() => window.print()}
                className="px-4 py-2 rounded-lg bg-violet-900 text-sm text-violet-100 border border-violet-700 hover:bg-violet-800 transition"
              >
                Save as PDF
              </button>
            </div>
          </aside>
        </section>

        {/* Footer */}
        <footer className="mt-12 text-center text-sm text-violet-500">
          <p>
            © 2025 {data.displayName}. Designed with 💜 using React & TailwindCSS.
          </p>
        </footer>
      </main>
    </div>
  );
}
