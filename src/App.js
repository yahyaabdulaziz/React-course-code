import { useState } from "react";

export default function App() {
  const [activeSection, setActiveSection] = useState("about");

  const cvData = {
    name: "Yahya Abdul-Aziz Ismail",
    title: "Mobile Developer",
    location: "New Cairo, Cairo, Egypt",
    phone: "+201019970489",
    email: "yahya.abdelaziz.ismail@gmail.com",
    summary:
      "Solution-oriented and problem solver with 2 years of experience building and maintaining software and software architecture.",
    experience: [
      {
        company: "UMC (Jeddah, KSA – BNS, Egypt)",
        position: "Flutter Developer",
        period: "Apr, 2025 - Present (Full time)",
      },
      {
        company: "Opream (BNS, Egypt)",
        position: "Flutter Developer",
        period: "Jan, 2025 - Apr, 2025 (Full time)",
      },
      {
        company: "Tek Part (Riyadh, KSA – BNS, Egypt)",
        position: "Flutter Developer",
        period: "Apr, 2024 – Dec, 2024 (Full time)",
      },
      {
        company: "Safe Hand (BNS, Egypt)",
        position: "Flutter Developer",
        period: "Sep, 2023 – Apr, 2024",
      },
    ],
    projects: [
      {
        name: "Sportat App",
        description:
          "Professional application for gym subscriptions and sport reservations with nearest location search and sports store shopping.",
      },
      {
        name: "Clinical App",
        description:
          "Application for clinics with reservation management, patient tracking, prescriptions, medical analyses, and emergency chat.",
      },
      {
        name: "Engaz App",
        description:
          "Bus reservation and subscription system with user authentication, trip management, and wallet support.",
      },
      {
        name: "Cavello App",
        description:
          "Fast and reliable food delivery app offering local and international cuisines.",
      },
      {
        name: "On Way",
        description:
          "Professional application for ticketing/booking drivers and following bookings similar to Uber.",
      },
    ],
    skills: {
      "State Management": ["Provider", "BLOC", "GetX", "Set state"],
      "Networking Clients": ["DIO", "HTTPS"],
      Databases: ["SQFlite", "Hive"],
      "Architecture Patterns": ["Application layer", "Clean arch", "MVVM"],
      Languages: ["Dart", "Java", "C#"],
    },
    education: [
      {
        period: "Apr, 2022 - Oct, 2022",
        school: "Route Academy",
        program: "Cross platform mobile development - Flutter",
      },
      {
        period: "2016 - 2020",
        school: "Beni-Suef Faculty of computers and artificial intelligence",
        program: "Bachelor of Computer Science",
      },
    ],
  };

  const headerStyle = {
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    color: "white",
    padding: "40px 20px",
    textAlign: "center",
    borderRadius: "8px",
    marginBottom: "30px",
    boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
  };

  const navStyle = {
    display: "flex",
    gap: "10px",
    marginBottom: "30px",
    flexWrap: "wrap",
    justifyContent: "center",
  };

  const buttonStyle = (isActive) => ({
    padding: "10px 20px",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    fontSize: "14px",
    fontWeight: "bold",
    background: isActive ? "#667eea" : "#e0e0e0",
    color: isActive ? "white" : "#333",
    transition: "all 0.3s ease",
  });

  const cardStyle = {
    background: "white",
    padding: "20px",
    marginBottom: "15px",
    borderRadius: "8px",
    boxShadow: "0 2px 4px rgba(0, 0, 0, 0.1)",
    borderLeft: "4px solid #667eea",
  };

  const sectionStyle = {
    maxWidth: "800px",
    margin: "0 auto",
    fontFamily: "Arial, sans-serif",
  };

  return (
    <div style={sectionStyle}>
      <div style={headerStyle}>
        <h1 style={{ margin: "0 0 10px 0", fontSize: "32px" }}>
          {cvData.name}
        </h1>
        <p style={{ margin: "5px 0", fontSize: "18px" }}>{cvData.title}</p>
        <p style={{ margin: "5px 0", fontSize: "14px" }}>
          📍 {cvData.location}
        </p>
        <p style={{ margin: "5px 0", fontSize: "14px" }}>
          📧 {cvData.email} | ☎️ {cvData.phone}
        </p>
      </div>

      <div style={navStyle}>
        {["about", "experience", "projects", "skills", "education"].map(
          (section) => (
            <button
              key={section}
              style={buttonStyle(activeSection === section)}
              onClick={() => setActiveSection(section)}
            >
              {section.charAt(0).toUpperCase() + section.slice(1)}
            </button>
          )
        )}
      </div>

      {activeSection === "about" && (
        <div style={cardStyle}>
          <h2 style={{ color: "#667eea", marginTop: 0 }}>Career Summary</h2>
          <p>{cvData.summary}</p>
        </div>
      )}

      {activeSection === "experience" && (
        <div>
          <h2 style={{ color: "#667eea" }}>Work Experience</h2>
          {cvData.experience.map((job, index) => (
            <div key={index} style={cardStyle}>
              <h3 style={{ margin: "0 0 5px 0", color: "#333" }}>
                {job.position}
              </h3>
              <p
                style={{ margin: "0 0 5px 0", color: "#666", fontSize: "14px" }}
              >
                {job.company}
              </p>
              <p style={{ margin: "0", color: "#888", fontSize: "13px" }}>
                {job.period}
              </p>
            </div>
          ))}
        </div>
      )}

      {activeSection === "projects" && (
        <div>
          <h2 style={{ color: "#667eea" }}>Projects</h2>
          {cvData.projects.map((project, index) => (
            <div key={index} style={cardStyle}>
              <h3 style={{ margin: "0 0 10px 0", color: "#333" }}>
                {project.name}
              </h3>
              <p style={{ margin: "0", color: "#666", lineHeight: "1.6" }}>
                {project.description}
              </p>
            </div>
          ))}
        </div>
      )}

      {activeSection === "skills" && (
        <div>
          <h2 style={{ color: "#667eea" }}>Professional Skills</h2>
          {Object.entries(cvData.skills).map(([category, items]) => (
            <div key={category} style={cardStyle}>
              <h4 style={{ margin: "0 0 10px 0", color: "#667eea" }}>
                {category}
              </h4>
              <p style={{ margin: "0", color: "#666" }}>{items.join(", ")}</p>
            </div>
          ))}
        </div>
      )}

      {activeSection === "education" && (
        <div>
          <h2 style={{ color: "#667eea" }}>Education</h2>
          {cvData.education.map((edu, index) => (
            <div key={index} style={cardStyle}>
              <h3 style={{ margin: "0 0 5px 0", color: "#333" }}>
                {edu.program}
              </h3>
              <p
                style={{ margin: "0 0 5px 0", color: "#666", fontSize: "14px" }}
              >
                {edu.school}
              </p>
              <p style={{ margin: "0", color: "#888", fontSize: "13px" }}>
                {edu.period}
              </p>
            </div>
          ))}
        </div>
      )}

      <div style={{ textAlign: "center", marginTop: "40px", color: "#666" }}>
        <p>© 2025 Yahya Abdul-Aziz Ismail. All rights reserved.</p>
      </div>
    </div>
  );
}
