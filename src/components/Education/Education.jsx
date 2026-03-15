import "./Education.css";

function Education({ educations, onChange, onAdd, onDelete }) {
  return (
    <section className="form-card">
      <h2>Education</h2>
      {educations.map((edu) => (
        <div key={edu.id} className="entry-wrapper">
          <div className="input-group">
            <label htmlFor={`school-${edu.id}`}>School / University</label>
            <input
              type="text"
              id={`school-${edu.id}`}
              placeholder="Enter School Name"
              value={edu.schoolName}
              onChange={(e) => onChange(edu.id, "schoolName", e.target.value)}
            />
          </div>

          <div className="input-group">
            <label htmlFor={`degree-${edu.id}`}>Degree</label>
            <input
              type="text"
              id={`degree-${edu.id}`}
              placeholder="Enter Degree"
              value={edu.degree}
              onChange={(e) => onChange(edu.id, "degree", e.target.value)}
            />
          </div>

          <div className="date-row">
            <div className="input-group">
              <label htmlFor={`edu-start-${edu.id}`}>Start Date</label>
              <input
                type="text"
                id={`edu-start-${edu.id}`}
                placeholder="mm/yyyy"
                value={edu.startDate}
                onChange={(e) => onChange(edu.id, "startDate", e.target.value)}
              />
            </div>
            <div className="input-group">
              <label htmlFor={`edu-end-${edu.id}`}>End Date</label>
              <input
                type="text"
                id={`edu-end-${edu.id}`}
                placeholder="present"
                value={edu.endDate}
                onChange={(e) => onChange(edu.id, "endDate", e.target.value)}
              />
            </div>
          </div>

          <div className="input-group">
            <label htmlFor={`edu-loc-${edu.id}`}>Location</label>
            <input
              type="text"
              id={`edu-loc-${edu.id}`}
              placeholder="Enter Location"
              value={edu.location}
              onChange={(e) => onChange(edu.id, "location", e.target.value)}
            />
          </div>

          <button className="btn-delete" onClick={() => onDelete(edu.id)}>
            Delete
          </button>
        </div>
      ))}
      <button className="btn-add" onClick={onAdd}>
        + Education
      </button>
    </section>
  );
}

export default Education;
