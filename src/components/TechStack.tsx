const skills = [
  "Python",
  "C++",
  "C",
  "SQL",
  "Scikit-learn",
  "Pandas",
  "Matplotlib",
  "Seaborn",
  "NumPy",
  "OpenCV",
  "TensorFlow",
  "XGBoost",
  "Git",
  "GitHub",
  "Google Colab",
  "Jupyter Notebook",
  "MySQL",
  "MongoDB",
];

const TechStack = () => (
  <section className="techstack" aria-labelledby="techstack-title">
    <h2 id="techstack-title">Skills &amp; Tools</h2>
    <ul className="techstack-skills">
      {skills.map((skill) => (
        <li key={skill}>{skill}</li>
      ))}
    </ul>
  </section>
);

export default TechStack;
