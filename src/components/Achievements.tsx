import "./styles/Achievements.css";

const achievements = [
  {
    number: "01",
    title: "3rd Place",
    event: "BIS Hackathon",
    description:
      "Placed third with a sustainability-focused technology solution.",
  },
  {
    number: "02",
    title: "Finalist",
    event: "AI for Education Hackathon",
    description: "Selected as a finalist for an AI-powered education solution.",
  },
  {
    number: "03",
    title: "1st Year Winner",
    event: "Republic Day Parade · CSE Department",
    description: "Winner in the 1st Year category, 2024.",
  },
];

const Achievements = () => (
  <section className="achievements-section section-container" id="achievements">
    <div className="achievements-container">
      <p className="achievements-eyebrow">Highlights</p>
      <h2>Achievements</h2>
      <div className="achievements-grid">
        {achievements.map((achievement) => (
          <article className="achievement-card" key={achievement.number}>
            <span className="achievement-number">{achievement.number}</span>
            <div>
              <p className="achievement-event">{achievement.event}</p>
              <h3>{achievement.title}</h3>
              <p className="achievement-description">
                {achievement.description}
              </p>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default Achievements;
