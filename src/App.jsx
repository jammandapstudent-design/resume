import React from "react";

function Header() {
  return (
    <div className="header">
      <img
        src="images/profile.png"
        alt="Profile"
        className="profile-pic"
      />
     <h1 className="name">John Adrielle Mandap</h1>
    </div>
  );
}

function Contact() {
  return (
    <div className="section">
      <h2 className="section-title">Contact</h2>
      <p>
        <strong>Address</strong>
        <br />
        San Nicolas, Minalin, Pampanga
      </p>
      <p>
        <strong>Phone</strong>
        <br />
        +63 921 532 8910
      </p>
      <p>
        <strong>E-mail</strong>
        <br />
        jammandap.student@ua.edu.ph
      </p>
    </div>
  );
}


function Skills() {
  return (
    <div className="section">
      <h2 className="section-title">Skills</h2>
      <ul className="skills-list">
        <li>I have a solid understanding of operating systems such as Windows and Linux, including user management and basic troubleshooting.</li>
        <li>I can configure and troubleshoot network devices like routers and switches, and understand IP addressing and subnetting.</li>
        <li>I have experience setting up and managing virtual machines using tools like VirtualBox or VMware.</li>
        <li>I am capable of analyzing system logs to identify issues and perform basic diagnostic procedures.</li>
        <li>I am eager to deepen my knowledge of IT infrastructure, security, and programming to grow in technical expertise.</li>
      </ul>
    </div>
  );
}


function Profile() {
  return (
    <div className="main-section">
      <p>
        Dynamic and results-oriented professional with extensive experience in
        leading diverse teams, overseeing large-scale projects, and driving
        organizational success. Skilled in streamlining operations, fostering
        innovation, and maintaining a focus on quality and efficiency.
        Recognized for strong communication skills, strategic thinking, and a
        dedication to achieving measurable outcomes through collaborative
        leadership and continuous improvement.
      </p>
    </div>
  );
}


function Education() {
  return (
    <div className="main-section">
      <h2 className="main-title">Education</h2>
      <div className="line"></div>
      <div className="edu-entry">
        <h3 style={{marginLeft: '150px'}}>Bachelor of Information Technology</h3>
        <p style={{marginLeft: '150px'}}>University of the Assumption - City of San</p>
      </div>
    </div>
  );
}

function JobEntry({ year, title, company, details }) {
  return (
    <div className="job-entry">
      <div className="job-year">{year}</div>
      <div className="job-details">
        <h3>{title}</h3>
        <p><em>{company}</em></p>
        <ul>
          {details.map((d, i) => (
            <li key={i}>{d}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function Experience() {
  return (
    <div className="main-section">
      <h2 className="main-title">Experience</h2>
      <hr />
      <JobEntry
        year="2021 - Current"
        title="IT Support Specialist"
        company="Globe Telecom, Inc. – Taguig City, Philippines"
        details={[
          "Provided technical support to employees and clients, resolving hardware, software, and network issues.",
          "Assisted in the deployment and maintenance of enterprise systems.",
          "Monitored network performance and coordinated with senior engineers for troubleshooting.",
        ]}
      />
      <JobEntry
        year="2019 - 2021"
        title="Technical Support Assistant"
        company="University of Santo Tomas – Manila, Philippines"
        details={[
          "Troubleshot classroom hardware such as projectors and audio systems.",
          "Installed and updated academic software required for IT and engineering students.",
          "Helped in managing inventory of IT equipment and peripherals.",
        ]}
      />
      <JobEntry
        year="2015 – 2019"
        title="Senior Software Engineer"
        company="Fujitsu Philippines, Inc. – Makati City, Philippines"
        details={[
          "Designed and implemented scalable backend services supporting millions of users daily.",
          "Optimized system performance, reducing latency by 25%.",
        ]}
      />
    </div>
  );
}

export default function App() {
  return (
    <div className="resume">
      <style>{css}</style>

      <div className="sidebar">
        <Header />
        <Contact />
        <Skills />
      </div>

      <div className="main">
        <Profile />
        <Education />
        <Experience />
      </div>
    </div>
  );
}

const css = `
body {
  margin: 0;
  font-family: Arial, sans-serif;
}

.resume {
  display: flex;
  width: 900px;
  margin: 20px auto;
  border: 1px solid #ccc;
}

.sidebar {
  width: 30%;
  background-color: #0d3c61;
  color: white;
  padding: 20px;
  box-sizing: border-box;
}

.profile-pic {
  width: 100%;
  height: auto;
  margin-bottom: 20px;
}

.name {
  font-size: 24px;
  margin: 0;
}

.section {
  margin-top: 20px;
}

.section-title {
  font-size: 16px;
  margin-bottom: 10px;
  border-bottom: 1px solid white;
  padding-bottom: 5px;
}

.skills-list {
  list-style-type: disc;
  padding-left: 20px;
  font-size: 14px;
}

.main {
  width: 70%;
  background-color: white;
  color: black;
  padding: 20px;
  box-sizing: border-box;
}

.main-section {
  margin-bottom: 20px;
}

.main-title {
  font-size: 18px;
  color: #0d3c61;
  margin-bottom: 5px;
}

.edu-entry h3,
.job-details h3 {
  font-size: 16px;
  margin: 5px 0;
}

.edu-entry p,
.job-details p {
  font-size: 14px;
  margin: 0;
}

.job-entry {
  display: flex;
  margin: 15px 0;
}

.job-year {
  width: 120px;
  font-size: 14px;
  color: #555;
}

.job-details {
  flex: 1;
}

.job-details ul {
  margin: 5px 0 0 20px;
  padding: 0;
  font-size: 14px;
}
`;