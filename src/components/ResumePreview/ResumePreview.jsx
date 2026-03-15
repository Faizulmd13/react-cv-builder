import "./ResumePreview.css";

function ResumePreview({ data }) {
  const { personalInfo, sections } = data;

  return (
    <div className="resume-container">
      {/* 1. Header Section */}
      <header className="resume-header">
        <h1>{personalInfo.fullName || "Your Name"}</h1>
        <div className="contact-info">
          <span>{personalInfo.email}</span>
          <span>{personalInfo.phoneNumber}</span>
          <span>{personalInfo.address}</span>
        </div>
      </header>

      <div className="resume-body">
        {/* 2. Education Section */}
        <section className="resume-section">
          <h2 className="section-title">Education</h2>
          {sections.educations.map((edu) => (
            <div key={edu.id} className="resume-entry">
              <div className="entry-dates">
                {edu.startDate} – {edu.endDate}
                <div className="entry-location">{edu.location}</div>
              </div>
              <div className="entry-details">
                <div className="entry-main">{edu.schoolName}</div>
                <div className="entry-sub">{edu.degree}</div>
              </div>
            </div>
          ))}
        </section>

        {/* 3. Experience Section */}
        <section className="resume-section">
          <h2 className="section-title">Professional Experience</h2>
          {sections.experiences.map((exp) => (
            <div key={exp.id} className="resume-entry">
              <div className="entry-dates">
                {exp.startDate} – {exp.endDate}
                <div className="entry-location">{exp.location}</div>
              </div>
              <div className="entry-details">
                <div className="entry-main">{exp.companyName}</div>
                <div className="entry-sub">{exp.positionTitle}</div>
                <p className="entry-description">{exp.description}</p>
              </div>
            </div>
          ))}
        </section>
      </div>
    </div>
  );
}

export default ResumePreview;
