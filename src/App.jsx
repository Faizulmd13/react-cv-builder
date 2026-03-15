import { useState } from "react";
import exampleData from "./exampleData";
import PersonalInfo from "./components/PersonalInfo/PersonalInfo";
import Education from "./components/Education/Education";
import Experience from "./components/Experience/Experience";
import ResumePreview from "./components/ResumePreview/ResumePreview";
import "./App.css";

function App() {
  const [resume, setResume] = useState(exampleData);

  const handlePersonalChange = (e) => {
    const { name, value } = e.target;
    setResume({
      ...resume,
      personalInfo: { ...resume.personalInfo, [name]: value },
    });
  };

  const handleSectionChange = (sectionName, id, field, value) => {
    setResume({
      ...resume,
      sections: {
        ...resume.sections,
        [sectionName]: resume.sections[sectionName].map((item) =>
          item.id === id ? { ...item, [field]: value } : item,
        ),
      },
    });
  };

  const addItem = (sectionName, newItemTemplate) => {
    setResume({
      ...resume,
      sections: {
        ...resume.sections,
        [sectionName]: [
          ...resume.sections[sectionName],
          { ...newItemTemplate, id: crypto.randomUUID() },
        ],
      },
    });
  };

  const deleteItem = (sectionName, id) => {
    setResume({
      ...resume,
      sections: {
        ...resume.sections,
        [sectionName]: resume.sections[sectionName].filter(
          (item) => item.id !== id,
        ),
      },
    });
  };

  return (
    <div className="app-container">
      <div className="edit-side">
        <PersonalInfo
          data={resume.personalInfo}
          onChange={handlePersonalChange}
        />

        <Education
          educations={resume.sections.educations}
          onChange={(id, field, value) =>
            handleSectionChange("educations", id, field, value)
          }
          onAdd={() =>
            addItem("educations", {
              schoolName: "",
              degree: "",
              location: "",
              startDate: "",
              endDate: "",
              isCollapsed: false,
              isHidden: false,
            })
          }
          onDelete={(id) => deleteItem("educations", id)}
        />

        <Experience
          experiences={resume.sections.experiences}
          onChange={(id, field, value) =>
            handleSectionChange("experiences", id, field, value)
          }
          onAdd={() =>
            addItem("experiences", {
              companyName: "",
              positionTitle: "",
              location: "",
              description: "",
              startDate: "",
              endDate: "",
              isCollapsed: false,
              isHidden: false,
            })
          }
          onDelete={(id) => deleteItem("experiences", id)}
        />
      </div>

      <div className="preview-side">
        <ResumePreview data={resume} />
      </div>
    </div>
  );
}

export default App;
