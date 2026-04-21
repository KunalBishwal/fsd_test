import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../services/api";
import type { Member } from "../types/Member";
import "./MemberDetails.css";

const MemberDetails = () => {
  const { id } = useParams();
  const [member, setMember] = useState<Member | null>(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchMember = async () => {
      try {
        const res = await API.get(`/members/${id}`);
        setMember(res.data);
      } catch (error) {
        console.error("Error fetching member details:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchMember();
  }, [id]);

  if (loading) {
    return (
      <div className="loader-story-container">
        <p>[ Loading Character... ]</p>
      </div>
    );
  }

  if (!member) {
    return (
      <div className="story-panel error-story">
        <h2>Character Not Found</h2>
        <p>This page appears to be torn from the book.</p>
        <button onClick={() => navigate("/members")} className="primary-btn-story">Return to Directory</button>
      </div>
    );
  }

  return (
    <div className="member-details-story reveal-on-scroll">
      <div className="story-panel navigation-panel">
        <button onClick={() => navigate("/members")} className="back-btn-story">
          &larr; [ Back ]
        </button>
      </div>

      <div className="story-panel profile-story-panel">
        <div className="profile-sketch-box">
          <img 
            src={`http://localhost:5000/uploads/${member.image}`} 
            alt={member.name} 
            className="profile-sketch"
            onError={(e) => {
              (e.target as HTMLImageElement).src = "https://ui-avatars.com/api/?name=" + encodeURIComponent(member.name) + "&background=F5EFEB&color=6C5745";
            }}
          />
        </div>
        
        <div className="profile-script">
          <div className="script-header">
            <h1 className="script-name">{member.name}</h1>
            <h2 className="script-role">ROLE: {member.role}</h2>
          </div>

          <div className="script-body">
            <div className="script-section">
              <h3>Contact Specs</h3>
              <ul className="script-list">
                <li><strong>EMAIL:</strong> {member.email}</li>
                <li><strong>PHONE:</strong> [REDACTED IN SCRIPT]</li>
                <li><strong>ID:</strong> {member._id}</li>
              </ul>
            </div>

            <div className="script-section">
              <h3>Character Notes</h3>
              <p className="typewriter-text">
                {member.name} enters the scene as the primary {member.role}. 
                Known for precise execution and unwavering dedication to the overall narrative arc.
                Will play a crucial role in upcoming acts.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MemberDetails;