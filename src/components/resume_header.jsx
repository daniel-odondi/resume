import photo1 from "/public/photos/photo1.jpg";
import photo2 from "/public/photos/photo2.jpg";
import photo3 from "/public/photos/photo3.jpg";
const professionalSummary = `
I'm a results-oriented MySQL Database Administrator with over 4 years of hands-on experience in ensuring that mission-critical database systems are always available, secure, and performing at their best. I have a solid track record in designing strong database architectures, monitoring tasks, leading intricate migration and optimization projects.
`;

const workHistory = [
  "2020 – To October 2025: Database Administrator | Devki Steel Mills - Kwale",
  "2014 – 2020 Customer Service Representative | Cellulant Kenya",
  "2003 – 2014 IT Assistant | Mumias Sugar Company Ltd:",
];
const devkiduties = [
  "Create and maintain the database schema—tables, views, indexes, constraints, and relationships.",
  "Install, configure, and create new database instances to support new applications.",
  "Monitoring database performance, analyze and optimize slow-running SQL queries by examining query execution plans, suggesting index changes, or rewriting queries.",
  "Adjust database configuration parameters (e.g., memory allocation, cache sizes) for optimal performance.",
  "Create and manage database user",
  "Implement and enforce robust security policies, granting permissions",
  "Manage encryption of data at rest and in transit.",
  "Apply security patches and updates to protect against known vulnerabilities.",
  "Develop, implement, and test a comprehensive backup strategy",
  "Create and document disaster recovery procedures to ensure business continuity in case of data loss or system failure.",
  "Plan and execute the installation of service packs, patches, and version upgrades for the DBMS software.",
];

const Cellulantduties = [
  " Served as the primary point of contact for calls, emails, texts, and walk-ins, providing professional and attentive customer support",
  "Accurately processed daily cash and card transactions using POS systems, barcode scanners, and card readers",
  "Managed inventory of 500+ items across store and facility operations, ensuring accurate tracking and availability",
  "Trained and on-boarded new employees through clear materials and hands-on instruction",
  " Collaborated with management to implement internal initiatives and improve operational workflows",
  " Created essential business documents, including customer contracts, employee forms, facility maps, and instruction sheets",
  " Streamlined paperwork processes to reduce staff workload and improve accuracy and consistency",
  " Supported facility operations with customer-facing tasks, including propane refills and on-site assistance",
];

const mumiasduties = [
  "Assisted in maintaining and troubleshooting IT infrastructure including hardware and software",
  "Provided basic technical support to staff members, resolving common issues and ensuring smooth operations",
  "Managed the installation and configuration of new software applications",
  "Supported the IT department in conducting routine maintenance tasks on servers and workstations",
  "Documented IT processes and procedures for future reference",
];

const skills = [
  "Technical skills: Deep knowledge of SQL, MYSQL Server, and backup/recovery tools",
  "Analytical mindset: Strong problem-solving and performance analysis skills",
  " Proactive and vigilant: Always thinking about performance, security, and potential failures before they happen",
  " Meticulous to detail: A small mistake can lead to significant data loss or downtime",
  " Strong communication: Ability to explain technical concepts to non-technical stakeholders",
  " Software development skills: Python, C, Visual Basic, HTML, CSS, JavaScript, React.js",
];

const education = [
  "Technical diploma in Information Technology, Kenya School of Professional Studies &Jomo Kenyatta University of Agriculture and Technology (JKUAT), Graduated: 2002",
  "Kenya Certificate of Secondary Education, Saye Secondary School, Graduated: 1997",
];
function resume_header() {
  return (
    <>
      <div
        style={{ display: "flex", gap: "20px", border: "1px solid #d8d0d0ff" }}
      >
        <div>
          <div>
            <img
              src={`${process.env.PUBLIC_URL}/photos/photo2.jpg`}
              alt="Profile photo"
              style={{ maxWidth: 250, align: "center" }}
            />
          </div>
          <div>
            <h2 style={{ color: "#1f1b1bff" }}>DANIEL OKELLO ODONDI</h2>
            <p style={{ color: "#060803ff" }}>Email: danielodondi@gmail.com</p>
            <p
              style={{
                color: "#240404ff",
                borderBottom: "3px solid #fc4747ff",
              }}
            >
              Address: P. O. Box 38112, 00623 Nairobi, Kenya.
            </p>
            <h3>Skills</h3>
            <p>
              {skills.map((skill, index) => (
                <li key={skill}>
                  {index + 1} {skill}
                </li>
              ))}
            </p>
          </div>
        </div>

        <div>
          <h1>Resume</h1>
          <h3 className="underline">Professional Summary</h3>
          <p>{professionalSummary}</p>
          <h3 className="underline">Work History</h3>
          <h4>{workHistory[0]}</h4>
          <p>
            {devkiduties.map((duty, index) => (
              <li key={duty}>
                {index + 1} {duty}
              </li>
            ))}
          </p>
          <h4>{workHistory[1]}</h4>
          <p>
            {Cellulantduties.map((duty, index) => (
              <li key={duty}>
                {index + 1} {duty}
              </li>
            ))}
          </p>

          <h4>{workHistory[2]}</h4>
          <p>
            {mumiasduties.map((duty, index) => (
              <li key={duty}>
                {index + 1} {duty}
              </li>
            ))}
          </p>

          <h3 className="underline">Education</h3>
          <p>
            {education.map((edu, index) => (
              <li key={edu}>
                {index + 1} {edu}
              </li>
            ))}
          </p>
        </div>
      </div>
    </>
  );
}

export default resume_header;
