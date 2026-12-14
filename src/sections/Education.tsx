
import { siteContent } from "../data/content";

export default function Education() {
  return (
    <section id="education" className="content-section education-section">
      <div className="container">
        <div className="education-heading">
          <h2>教育背景</h2>
        </div>

        <div className="education-list">
          {[...siteContent.education].sort((a, b) => (a.id === "cufe" ? -1 : b.id === "cufe" ? 1 : 0)).map((school) => (
            <article className="education-item" key={school.id}>
              <div className="education-top">
                <div>
                  <h3>{school.university}</h3>
                  <p className="education-degree">{school.degree}</p>
                  <p className="education-location">{school.location}</p>
                </div>

                <span className="education-period">
                  {school.period}
                </span>
              </div>

              <div className="education-details">
                <div>
                  <h4>相关课程</h4>
                  <p>{school.courses.join(" · ")}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
