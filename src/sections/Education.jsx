
import { motion } from 'framer-motion';

const education = [
  {
    date: '09/2026 — Present',
    degree: "Master's Degree in Engineering in Computer Science (LM-32)",
    school: 'University of Messina — UNIME, Italy',
    detail:
      'Advanced studies in Computer Engineering, focusing on Artificial Intelligence, Dependable Computing, Distributed Systems, Cybersecurity, and advanced computing technologies.',
  },
  {
    date: '09/2022 — 06/2025',
    degree: 'Engineering Degree in Computer Science',
    school: 'École Privée d’Ingénierie — EPI, Tunisia',
    detail: 'Specialization: Technology. Graduated with Excellent distinction.',
  },
  {
    date: '09/2020 — 06/2022',
    degree: 'Preparatory Studies for Engineering',
    school: 'Institut Préparatoire aux Études d’Ingénieurs — Monastir, Tunisia',
    detail: 'Engineering preparatory studies.',
  },
  {
    date: '2016 — 2020',
    degree: 'Scientific Baccalaureate',
    school: 'Lycée Secondaire Sayeda, Tunisia',
    detail: 'Scientific studies.',
  },
];

function Education() {
  return (
    <section className="section education-section" id="education">
      <div className="container">
        <div className="section-header">
          <div>
            <div className="section-label">07 — Education</div>
            <h2 className="section-title">The foundation behind the work.</h2>
          </div>
        </div>

        <div className="education-list">
          {education.map((item, index) => (
            <motion.article
              className="education-item"
              key={item.degree}
              initial={{ opacity: 0, x: -25 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: index * 0.08 }}
            >
              <span className="education-date">{item.date}</span>

              <div>
                <h3>{item.degree}</h3>
                <strong>{item.school}</strong>
                <p>{item.detail}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Education;
