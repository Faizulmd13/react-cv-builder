import "./Experience.css";

function Experience({ experiences, onChange, onAdd, onDelete }) {
  return (
    <section className="form-card">
      <h2>Professional Experience</h2>
      {experiences.map((exp) => (
        <div key={exp.id} className="entry-wrapper">
          <div className="input-group">
            <label htmlFor={`company-${exp.id}`}>Company Name</label>
            <input
              type="text"
              id={`company-${exp.id}`}
              placeholder="Enter Company Name"
              value={exp.companyName}
              onChange={(e) => onChange(exp.id, "companyName", e.target.value)}
            />
          </div>

          <div className="input-group">
            <label htmlFor={`title-${exp.id}`}>Position Title</label>
            <input
              type="text"
              id={`title-${exp.id}`}
              placeholder="Enter Position Title"
              value={exp.positionTitle}
              onChange={(e) =>
                onChange(exp.id, "positionTitle", e.target.value)
              }
            />
          </div>

          <div className="date-row">
            <div className="input-group">
              <label htmlFor={`exp-start-${exp.id}`}>Start Date</label>
              <input
                type="text"
                id={`exp-start-${exp.id}`}
                placeholder="mm/yyyy"
                value={exp.startDate}
                onChange={(e) => onChange(exp.id, "startDate", e.target.value)}
              />
            </div>
            <div className="input-group">
              <label htmlFor={`exp-end-${exp.id}`}>End Date</label>
              <input
                type="text"
                id={`exp-end-${exp.id}`}
                placeholder="present"
                value={exp.endDate}
                onChange={(e) => onChange(exp.id, "endDate", e.target.value)}
              />
            </div>
          </div>

          <div className="input-group">
            <label htmlFor={`desc-${exp.id}`}>Description</label>
            <textarea
              id={`desc-${exp.id}`}
              placeholder="Describe your responsibilities..."
              value={exp.description}
              onChange={(e) => onChange(exp.id, "description", e.target.value)}
            />
          </div>

          <button className="btn-delete" onClick={() => onDelete(exp.id)}>
            Delete
          </button>
        </div>
      ))}
      <button className="btn-add" onClick={onAdd}>
        + Experience
      </button>
    </section>
  );
}

export default Experience;
