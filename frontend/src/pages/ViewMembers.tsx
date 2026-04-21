import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import type { Member } from "../types/Member";
import "./ViewMembers.css";

const ViewMembers = () => {
  const [members, setMembers] = useState<Member[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchMembers = async () => {
      try {
        const res = await API.get("/members");
        setMembers(res.data);
      } catch (error) {
        console.error("Error fetching members:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchMembers();
  }, []);

  if (loading) {
    return (
      <div className="loader-story-container">
        <p>[ Loading Cast... ]</p>
      </div>
    );
  }

  return (
    <div className="members-story-page">
      <div className="story-panel reveal-on-scroll members-header">
        <h1>Cast of Characters</h1>
      </div>

      {members.length === 0 ? (
        <div className="story-panel reveal-on-scroll blank-story">
          <h3>The story has no characters yet.</h3>
          <button onClick={() => navigate("/add")} className="primary-btn-story">
            Draw the first character
          </button>
        </div>
      ) : (
        <div className="members-story-grid">
          {members.map((member, index) => (
            <div 
              key={member._id} 
              className="story-panel reveal-on-scroll character-panel"
              style={{ transitionDelay: `${index * 0.1}s` }}
              onClick={() => navigate(`/members/${member._id}`)}
            >
              <div className="character-portrait">
                <img 
                  src={`http://localhost:5000/uploads/${member.image}`} 
                  alt={member.name} 
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = "https://ui-avatars.com/api/?name=" + encodeURIComponent(member.name) + "&background=F5EFEB&color=6C5745";
                  }}
                />
              </div>
              <div className="character-stats">
                <h3 className="character-name">{member.name}</h3>
                <div className="stat-line">
                  <span className="stat-label">ROLE:</span> 
                  <span className="stat-value">{member.role}</span>
                </div>
                <div className="stat-line">
                  <span className="stat-label">CONTACT:</span> 
                  <span className="stat-value">{member.email}</span>
                </div>
              </div>
              <div className="panel-footer">
                <span>[ Read More ]</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ViewMembers;