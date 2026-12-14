
import { siteContent } from "../data/content";

export default function Experience() {
  return (
    <section
      id="experience"
      className="content-section experience-section"
    >
      <div className="container">
        <div className="experience-heading">
          <h2>工作经验</h2>
        </div>

        <div className="experience-timeline">
          <svg className="experience-route" viewBox="0 0 1000 250" preserveAspectRatio="none" aria-hidden="true">
            <path className="experience-route-line" d="M0 16 H900 C953 16 980 39 980 70 V180 C980 211 953 234 900 234 H0" />
          </svg>
          {[...siteContent.experience].sort((a, b) => {
            const chronology = ["xiaomi", "xiaomi-return", "deda", "ruder-finn", "oolong"];
            return chronology.indexOf(a.id) - chronology.indexOf(b.id);
          }).map((job, index) => (
            <article className="timeline-item" key={job.id}>
              <div className="timeline-content">
                <span className="timeline-dot">{String(index + 1).padStart(2, "0")}</span>
                <span className="timeline-period">
                  {job.period}
                </span>

                <h3>{job.company}</h3>
                <p className="timeline-position">
                  {job.position}
                </p>
                <p className="timeline-field">
                  {job.field}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
