import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>Education</h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Computer Science and Technology</h4>
                <h5>Kalinga Institute of Industrial Technology, Bhubaneswar</h5>
              </div>
              <h3>2024–28</h3>
            </div>
            <p>
              B.Tech, August 2024–May 2028. Current CGPA: 9.36.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Higher Secondary Education</h4>
                <h5>Bankura Zilla School</h5>
              </div>
              <h3>2021–2023</h3>
            </div>
            <p>Class 12 Boards- 83.2%.</p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Secondary Education</h4>
                <h5>Vivekananda Siksha Niketan High School</h5>
              </div>
              <h3>2012–2021</h3>
            </div>
            <p>Class 10 Boards- 95%.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
