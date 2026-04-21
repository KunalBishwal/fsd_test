import { useNavigate } from "react-router-dom";
import "./Home.css";

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="home-story-container">
      <div className="story-panel reveal-on-scroll hero-panel">
        <h1 className="hero-title">TEAM DIRECTORY</h1>
        <p className="hero-subtitle">
          Welcome to the project storyboard. Track and manage your team members effortlessly.
        </p>
      </div>

      <div className="story-layout">
        <div className="story-panel reveal-on-scroll action-panel">
          <h2>Chapter 1: The Team</h2>
          <p>Browse through the existing cast of characters in our narrative.</p>
          <button className="primary-btn-story" onClick={() => navigate("/members")}>
            View Directory &rarr;
          </button>
        </div>

        <div className="story-panel reveal-on-scroll action-panel" style={{ transitionDelay: "0.2s" }}>
          <h2>Chapter 2: New Faces</h2>
          <p>Introduce a new character to the project storyboard.</p>
          <button className="secondary-btn-story" onClick={() => navigate("/add")}>
            + Add Member
          </button>
        </div>
      </div>
      
      <div className="story-panel reveal-on-scroll footer-panel" style={{ transitionDelay: "0.4s" }}>
        <h3>Project Stats</h3>
        <ul className="stats-list">
          <li><strong>Status:</strong> Active Plotline</li>
          <li><strong>Security:</strong> 100% Encrypted Script</li>
          <li><strong>Access:</strong> 24/7 Availability</li>
        </ul>
      </div>
    </div>
  );
};

export default Home;