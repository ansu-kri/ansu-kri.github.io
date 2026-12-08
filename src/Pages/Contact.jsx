import { useState } from "react";
import { Box, Button, Text } from "@chakra-ui/react";
import { AiOutlineMail, AiOutlineGithub, AiOutlineLinkedin } from "react-icons/ai";
import "./Page.css";

function Contacts() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("");

  const update = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
    setErrors({ ...errors, [event.target.name]: "" });
  };

  const submit = (event) => {
    event.preventDefault();
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) nextErrors.email = "Please enter a valid email address.";
    if (!form.subject.trim()) nextErrors.subject = "Please add a subject.";
    if (form.message.trim().length < 10) nextErrors.message = "Please enter at least 10 characters.";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;

    setStatus("opening");
    const subject = encodeURIComponent(form.subject);
    const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`);
    window.location.href = `mailto:ansukummari@gmail.com?subject=${subject}&body=${body}`;
    setStatus("success");
  };

  return (
    <Box id="Contact" className="section-shell contact-section">
      <Box className="section-container contact-grid">
        <Box className="contact-copy">
          <Text className="eyebrow">Contact</Text>
          <Text as="h2" className="section-title">Let’s discuss your next opportunity</Text>
          <Text className="contact-intro">
            Open to product-based company roles, modern engineering teams, freelance work and remote opportunities.
          </Text>
          <Box className="contact-links">
            <a href="mailto:ansukummari@gmail.com"><AiOutlineMail /><span>ansukummari@gmail.com</span></a>
            <a href="https://github.com/ansu-kri" target="_blank" rel="noreferrer"><AiOutlineGithub /><span>github.com/ansu-kri</span></a>
            <a href="https://www.linkedin.com/in/iamansu/" target="_blank" rel="noreferrer"><AiOutlineLinkedin /><span>linkedin.com/in/iamansu</span></a>
          </Box>
        </Box>
        <Box as="form" className="contact-form" onSubmit={submit} noValidate>
          <Box className="form-row">
            <label>
              Name
              <input name="name" value={form.name} onChange={update} placeholder="Your name" />
              {errors.name && <Text className="form-error">{errors.name}</Text>}
            </label>
            <label>
              Email
              <input name="email" type="email" value={form.email} onChange={update} placeholder="you@example.com" />
              {errors.email && <Text className="form-error">{errors.email}</Text>}
            </label>
          </Box>
          <label>
            Subject
            <input name="subject" value={form.subject} onChange={update} placeholder="What would you like to discuss?" />
            {errors.subject && <Text className="form-error">{errors.subject}</Text>}
          </label>
          <label>
            Message
            <textarea name="message" value={form.message} onChange={update} placeholder="Tell me about the role or project..." rows="6" />
            {errors.message && <Text className="form-error">{errors.message}</Text>}
          </label>
          <Button type="submit" className="contact-submit" isDisabled={status === "opening"}>
            {status === "opening" ? "Opening email..." : "Send Message"}
          </Button>
          {status === "success" && <Text className="form-success" role="status">Your email application should now be open.</Text>}
        </Box>
      </Box>
      <Box as="footer" className="site-footer">
        <Text>© {new Date().getFullYear()} Ansu Kumari</Text>
        <Text>Full-Stack Developer</Text>
      </Box>
    </Box>
  );
}

export default Contacts;