import { Award, BookOpenCheck } from "lucide-react";
import { portfolioData } from "../data/portfolioData";

export default function Learning() {
  return (
    <section
      className="section-wrap section-space learning-section"
      aria-labelledby="learning-heading"
    >
      <div className="section-heading">
        <p className="eyebrow">CONTINUED LEARNING</p>
        <h2 id="learning-heading" className="section-title">
          Certifications & learning<span className="text-accent">.</span>
        </h2>
      </div>

      <div className="learning-grid">
        {portfolioData.certifications.map((certificate, index) => {
          const Icon = index === 0 ? Award : BookOpenCheck;
          return (
            <article className="learning-card" key={certificate.name}>
              <span className="learning-icon">
                <Icon size={20} aria-hidden="true" />
              </span>
              <div>
                <h3>{certificate.name}</h3>
                <p>{certificate.issuer}</p>
                <span className="learning-date">{certificate.date}</span>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
