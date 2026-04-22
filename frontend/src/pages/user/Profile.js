import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { Card, CardHeader, CardContent } from "../../components/common/Card";
import Input from "../../components/common/Input";
import Button from "../../components/common/Button";
import axios from "../../utils/axios";
import "./Profile.css";

const Profile = () => {
  const { user } = useSelector((state) => state.auth);
  const [activeTab, setActiveTab] = useState("personal");

  const [formData, setFormData] = useState({
    name: user?.name || "",
    email: user?.email || "",
    phone: user?.phone || "",
    location: "",
    title: "",
    education: "",
    experience: "",
    skills: "",
  });

  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const { data } = await axios.get("/profile/me");
        if (data?.user) {
          setFormData({
            name: data.user.name || "",
            email: data.user.email || "",
            phone: data.user.phone || "",
            location: data.user.location || "",
            title: data.user.title || "",
            education: data.user.education || "",
            experience: data.user.experience || "",
            skills: Array.isArray(data.user.skills)
              ? data.user.skills.join(", ")
              : data.user.skills || "",
          });
        }
      } catch (error) {
        setMessage(error.response?.data?.message || "Failed to load profile");
      }
    };

    loadProfile();
  }, []);

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
  };

  const handleSave = (e) => {
    e.preventDefault();
    setSaving(true);
    axios
      .put("/profile/me", {
        ...formData,
        skills: formData.skills,
      })
      .then(({ data }) => {
        setMessage(data?.message || "Profile updated successfully!");
      })
      .catch((error) => {
        setMessage(error.response?.data?.message || "Failed to update profile");
      })
      .finally(() => {
        setSaving(false);
        setTimeout(() => setMessage(""), 3000);
      });
  };

  return (
    <div className="profile-page container py-8">
      <div className="flex flex-col md:flex-row gap-4">
        {/* Sidebar */}
        <div className="profile-sidebar" style={{ flex: "0 0 250px" }}>
          <Card>
            <CardContent className="text-center">
              <div className="profile-avatar-placeholder">
                {formData.name ? formData.name.charAt(0).toUpperCase() : "U"}
              </div>
              <h3 className="mt-2 text-lg font-bold">
                {formData.name || "User Profile"}
              </h3>
              {/* <p className="text-muted text-sm">{formData.title || 'Add your professional title'}</p> */}

              {/* <div className="mt-3">
                <Button variant="outline" size="sm" fullWidth>Upload Photo</Button>
              </div> */}
            </CardContent>
          </Card>

          <Card className="mt-4">
            <div className="profile-nav">
              <Button
                variant="text"
                className={`profile-nav-item ${activeTab === "personal" ? "active" : ""}`}
                onClick={() => setActiveTab("personal")}
              >
                Personal Details
              </Button>
              <Button
                variant="text"
                className={`profile-nav-item ${activeTab === "professional" ? "active" : ""}`}
                onClick={() => setActiveTab("professional")}
              >
                Professional Info
              </Button>
              <Button
                variant="text"
                className={`profile-nav-item ${activeTab === "resume" ? "active" : ""}`}
                onClick={() => setActiveTab("resume")}
              >
                Generated Resume
              </Button>
            </div>
          </Card>
        </div>

        {/* Main Content */}
        <div className="profile-content" style={{ flex: 1 }}>
          <Card>
            <CardHeader>
              {activeTab === "personal" && "Personal Information"}
              {activeTab === "professional" && "Education & Experience"}
              {activeTab === "resume" && "Your Resume Data"}
            </CardHeader>
            <CardContent>
              {message && (
                <div className="profile-alert-success mb-3">{message}</div>
              )}

              <form onSubmit={handleSave}>
                {activeTab === "personal" && (
                  <div className="animation-fade-in">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      <Input
                        id="name"
                        label="Full Name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                      />
                      <Input
                        id="title"
                        label="Professional Title"
                        placeholder="e.g. Frontend Developer"
                        value={formData.title}
                        onChange={handleChange}
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2 mt-2">
                      <Input
                        id="email"
                        type="email"
                        label="Email Address"
                        value={formData.email}
                        onChange={handleChange}
                        required
                      />
                      <Input
                        id="phone"
                        label="Phone Number"
                        value={formData.phone}
                        onChange={handleChange}
                      />
                    </div>

                    <div className="mt-2">
                      <Input
                        id="location"
                        label="Location"
                        placeholder="City, Country"
                        value={formData.location}
                        onChange={handleChange}
                      />
                    </div>
                  </div>
                )}

                {activeTab === "professional" && (
                  <div className="animation-fade-in">
                    <div className="mt-2">
                      <label className="input-label">Education</label>
                      <textarea
                        id="education"
                        className="profile-textarea"
                        rows="4"
                        placeholder="E.g. B.S. in Computer Science - University of X (2018-2022)"
                        value={formData.education}
                        onChange={handleChange}
                      ></textarea>
                    </div>

                    <div className="mt-3">
                      <label className="input-label">Work Experience</label>
                      <textarea
                        id="experience"
                        className="profile-textarea"
                        rows="5"
                        placeholder="Detail your recent work experience..."
                        value={formData.experience}
                        onChange={handleChange}
                      ></textarea>
                    </div>

                    <div className="mt-3">
                      <label className="input-label">
                        Skills (Comma separated)
                      </label>
                      <textarea
                        id="skills"
                        className="profile-textarea"
                        rows="3"
                        placeholder="React, Node.js, Python, UI/UX"
                        value={formData.skills}
                        onChange={handleChange}
                      ></textarea>
                    </div>
                  </div>
                )}

                {activeTab === "resume" && (
                  <div className="animation-fade-in text-center py-4">
                    <div style={{ fontSize: "3rem", margin: "1rem 0" }}>📄</div>
                    <h3>Resume Data Extracted</h3>
                    <p className="text-muted mb-4">
                      No resume uploaded yet. Visit the Resume Tool to upload a
                      PDF or DOCX file, and let our AI automatically pull your
                      skills and experience here!
                    </p>
                    <Button
                      variant="outline"
                      onClick={() => (window.location.href = "/resume-upload")}
                    >
                      Go to Resume Tool
                    </Button>
                  </div>
                )}

                {activeTab !== "resume" && (
                  <div className="mt-4 text-right">
                    <Button type="submit" variant="primary" disabled={saving}>
                      {saving ? "Saving..." : "Save Profile Changes"}
                    </Button>
                  </div>
                )}
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Profile;
