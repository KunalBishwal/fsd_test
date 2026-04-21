import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import "./AddMember.css";

const AddMember = () => {
  const [formData, setFormData] = useState({
    name: "",
    role: "",
    email: ""
  });
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);
  
  const navigate = useNavigate();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0] || null;
    setFile(selectedFile);
    
    if (selectedFile) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
      };
      reader.readAsDataURL(selectedFile);
    } else {
      setPreview(null);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.role || !formData.email || !file) {
      alert("Please fill all fields and upload a photo.");
      return;
    }

    setLoading(true);
    try {
      const data = new FormData();
      data.append("name", formData.name);
      data.append("role", formData.role);
      data.append("email", formData.email);
      data.append("image", file);

      await API.post("/members", data);
      alert("Member added to the story! 📖");
      navigate("/members");
    } catch (error) {
      console.error(error);
      alert("Failed to add member. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="add-member-container">
      <div className="story-panel reveal-on-scroll form-panel">
        <div className="form-header">
          <h2>Character Profile Creation</h2>
        </div>
        
        <form onSubmit={handleSubmit} className="story-form">
          <div className="input-group">
            <label>Name:</label>
            <input 
              name="name" 
              placeholder="e.g. John Doe" 
              value={formData.name}
              onChange={handleInputChange} 
              required
            />
          </div>

          <div className="input-group">
            <label>Role:</label>
            <input 
              name="role" 
              placeholder="e.g. Protagonist" 
              value={formData.role}
              onChange={handleInputChange} 
              required
            />
          </div>

          <div className="input-group">
            <label>Contact:</label>
            <input 
              name="email" 
              type="email"
              placeholder="e.g. john@story.com" 
              value={formData.email}
              onChange={handleInputChange} 
              required
            />
          </div>

          <div className="file-upload-section">
            <label>Portrait:</label>
            <div className="story-file-box">
              <input 
                type="file" 
                accept="image/*"
                onChange={handleFileChange}
                id="file-input"
                hidden
              />
              <label htmlFor="file-input" className="file-label-story">
                {preview ? (
                  <img src={preview} alt="Preview sketched" className="image-preview" />
                ) : (
                  <div className="upload-placeholder-story">
                    <span>[ Drop Image Here ]</span>
                  </div>
                )}
              </label>
            </div>
          </div>

          <button type="submit" className="submit-btn-story" disabled={loading}>
            {loading ? "Sketching..." : "Save Character"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddMember;