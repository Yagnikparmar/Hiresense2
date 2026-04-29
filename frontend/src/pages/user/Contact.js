import React, { useState } from "react";
import { Card, CardHeader, CardContent } from '../../components/common/Card';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import axios from "../../utils/axios";

const Contact = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    subject: "",
    message: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.id]: e.target.value
    });
  };


  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post("/contact", formData);

      if (res.data.success) {
        alert("Message sent successfully!");

        setFormData({
          fullName: "",
          email: "",
          subject: "",
          message: ""
        });
      }
    } catch (error) {
      alert(error.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <div className="container py-8 animation-fade-in flex flex-center">
      <div style={{ width: '100%', maxWidth: '600px' }}>
        <Card>
          <CardHeader className="text-center">
            <h2 className="text-2xl text-nav-bg">Contact Us</h2>
            <p className="text-muted text-sm font-normal mt-1">
              Have questions about job applications or recruitment? Our team is here to help.
            </p>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                <Input
                  id="fullName"
                  label="Full Name"
                  placeholder="Name"
                  value={formData.fullName}
                  onChange={handleChange}
                  required
                />
                <Input
                  id="email"
                  type="email"
                  label="Email Address"
                  placeholder="Email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mt-2">
                <Input
                  id="subject"
                  label="Subject"
                  placeholder="How can we help?"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mt-2 mb-3">
                <label className="input-label" htmlFor="message">Message <span className="input-required">*</span></label>
                <textarea
                  id="message"
                  className="input-field"
                  placeholder="Write your message..."
                  rows="5"
                  value={formData.message}
                  onChange={handleChange}
                  style={{ resize: 'vertical' }}
                  required
                />
              </div>

              <Button type="submit" variant="primary" size="lg" fullWidth>
                Send Message
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Contact;