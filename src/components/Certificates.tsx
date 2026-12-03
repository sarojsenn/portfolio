import aimlCertificate from "../assets/Certificates/Certificate of AIML Training Edspark.png";
import deloitteCertificate from "../assets/Certificates/Deloitte Data Analytics.png";
import jpmorganCertificate from "../assets/Certificates/JP Morgan & Chase Software Engineering Job Simulation.png";
import tataCertificate from "../assets/Certificates/TATA GenAI Powered Data Analytics Job Simulation.png";
import "./styles/Certificates.css";

const certificates = [
  {
    title: "AI/ML Training",
    issuer: "Edspark",
    image: aimlCertificate,
  },
  {
    title: "Data Analytics Job Simulation",
    issuer: "Deloitte",
    image: deloitteCertificate,
  },
  {
    title: "Software Engineering Job Simulation",
    issuer: "JPMorgan Chase & Co.",
    image: jpmorganCertificate,
  },
  {
    title: "GenAI Powered Data Analytics Job Simulation",
    issuer: "Tata",
    image: tataCertificate,
  },
];

const Certificates = () => (
  <section className="certificates-section section-container" id="certificates">
    <div className="certificates-container">
      <p className="certificates-eyebrow">Learning and recognition</p>
      <h2>Certificates</h2>
      <div className="certificates-grid">
        {certificates.map((certificate, index) => (
          <figure className="certificate-card" key={certificate.issuer}>
            <img
              src={certificate.image}
              alt={`${certificate.issuer} ${certificate.title} certificate`}
              loading="lazy"
            />
            <figcaption>
              <h3>{certificate.title}</h3>
              <p>{certificate.issuer}</p>
            </figcaption>
            <span className="certificate-number">
              {String(index + 1).padStart(2, "0")}
            </span>
          </figure>
        ))}
      </div>
    </div>
  </section>
);

export default Certificates;
