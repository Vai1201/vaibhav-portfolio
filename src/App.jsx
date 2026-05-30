import React from "react";

export default function App() {
  const projects = [
    {
      title: "Agentic AI Blog Generation & Translation System",
      type: "AI Product / GenAI Project",
      description:
        "Built an end-to-end Agentic AI application using LangGraph, FastAPI, LangChain, and Groq LLMs.",
    },
    {
      title: "Digital Loan Origination System Case Study",
      type: "Business Analysis / Product Case Study",
      description:
        "Designed an end-to-end digital transformation case study for loan processing.",
    },
    {
      title: "AI & Data Governance Project",
      type: "Data Governance",
      description:
        "Implemented data quality, governance, validation and stewardship framework.",
    },
    {
      title: "Power BI Dashboard",
      type: "Analytics",
      description:
        "Interactive dashboard with KPIs, DAX measures and business insights.",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <h1 className="text-5xl font-bold">
          Hi, I'm Vaibhav Gautam
        </h1>

        <p className="mt-6 text-lg text-gray-600 max-w-3xl">
          PMP Certified Professional with experience in Business Analysis,
          AI Products, Data Analytics, Project Management, and Data Governance.
        </p>

        <div className="mt-8 flex gap-4">
          <a
            href="https://github.com/"
            className="bg-black text-white px-5 py-3 rounded-xl"
          >
            GitHub
          </a>

          <a
            href="https://linkedin.com/"
            className="border px-5 py-3 rounded-xl"
          >
            LinkedIn
          </a>
        </div>
      </section>

      {/* About */}
      <section className="max-w-6xl mx-auto px-6 py-10">
        <h2 className="text-3xl font-bold">About Me</h2>

        <p className="mt-4 text-gray-600">
          I enjoy solving business problems through technology, AI,
          analytics and product thinking. My portfolio showcases AI,
          Business Analysis, Product Management and Data Governance projects.
        </p>
      </section>

      {/* Skills */}
      <section className="max-w-6xl mx-auto px-6 py-10">
        <h2 className="text-3xl font-bold">Skills</h2>

        <div className="flex flex-wrap gap-3 mt-5">
          {[
            "Product Management",
            "Business Analysis",
            "Project Management",
            "Agile",
            "AI Agents",
            "LangGraph",
            "Python",
            "SQL",
            "Power BI",
            "Data Governance",
            "Stakeholder Management",
            "Requirements Gathering",
          ].map((skill) => (
            <span
              key={skill}
              className="border rounded-full px-4 py-2 bg-white"
            >
              {skill}
            </span>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section className="max-w-6xl mx-auto px-6 py-10">
        <h2 className="text-3xl font-bold">Projects</h2>

        <div className="grid md:grid-cols-2 gap-6 mt-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-6 border shadow-sm"
            >
              <p className="text-sm text-gray-500">
                {project.type}
              </p>

              <h3 className="text-xl font-semibold mt-2">
                {project.title}
              </h3>

              <p className="mt-3 text-gray-600">
                {project.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Certifications */}
      <section className="max-w-6xl mx-auto px-6 py-10">
        <h2 className="text-3xl font-bold">Certifications</h2>

        <ul className="mt-4 space-y-2 text-gray-700">
          <li>✔ PMP</li>
          <li>✔ PL-300 Power BI Data Analyst</li>
          <li>✔ AWS Machine Learning Associate</li>
          <li>✔ CSPO (Planned)</li>
        </ul>
      </section>

      {/* Contact */}
      <section className="bg-black text-white mt-20">
        <div className="max-w-6xl mx-auto px-6 py-16">
          <h2 className="text-3xl font-bold">
            Let's Connect
          </h2>

          <p className="mt-4 text-gray-300">
            Open to opportunities in AI Product Management,
            Business Analysis, Data Governance, Analytics,
            and Project Management.
          </p>

          <p className="mt-6">
            Email: vaibhavkrgautam@gmail.com
          </p>
        </div>
      </section>
    </div>
  );
}