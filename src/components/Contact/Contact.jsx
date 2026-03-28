import React, { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { RiSendPlaneFill, RiMailLine, RiWhatsappLine, RiInstagramLine } from 'react-icons/ri';
import './Contact.css';

const CONTACT_LINKS = [
  {
    icon: <RiMailLine size={22} />,
    label: 'Email',
    value: 'vivekbaraiya1110@gmail.com',
    href: 'mailto:vivekbaraiya1110@gmail.com',
    id: 'contact-email-link',
  },
  {
    icon: <RiWhatsappLine size={22} />,
    label: 'WhatsApp',
    value: '+91 84692 21970',
    href: 'https://wa.me/918469221970',
    id: 'contact-wa-link',
  },
  {
    icon: <RiInstagramLine size={22} />,
    label: 'Instagram',
    value: '@vivek_.2406',
    href: 'https://www.instagram.com/vivek_.2406?igsh=cTR1OG91NXQxOGk2',
    id: 'contact-ig-link',
  },
];

const Contact = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  const [form, setForm] = useState({ name: '', email: '', project: '', message: '' });
  const [status, setStatus] = useState('');
  const [isErr, setIsErr] = useState(false);
  const [sending, setSending] = useState(false);

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async e => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      setIsErr(true);
      setStatus('⚠ Please fill in all required fields.');
      return;
    }
    setSending(true);
    setStatus('');

    // Build highly professional WhatsApp message
    const msg = encodeURIComponent(
      `Hi Vivek,\n\nI recently viewed your cinematic portfolio and was very impressed by your work. I am interested in collaborating with you on an upcoming project.\n\n*Client Details*\nName: ${form.name}\nEmail: ${form.email}\nProject Type: ${form.project || 'Not specified'}\n\n*Project Requirement:*\n${form.message}\n\nLooking forward to discussing this further with you.`
    );
    try {
      window.open(`https://wa.me/918469221970?text=${msg}`, '_blank', 'noopener,noreferrer');
      setIsErr(false);
      setStatus('✅ WhatsApp opened with your professional message ready to send!');
      setForm({ name: '', email: '', project: '', message: '' });
    } catch {
      setIsErr(true);
      setStatus('❌ Something went wrong. Please try emailing directly.');
    }
    setSending(false);
  };

  return (
    <section id="contact" className="contact section-padded" ref={ref}>
      <div className="container">
        <motion.div className="section-tag"
          initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }}>
          // GET IN TOUCH
        </motion.div>
        <motion.h2 className="section-title"
          initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7, delay: 0.1 }}>
          Let's Create Something <span className="gradient-text">Cinematic</span>
        </motion.h2>

        <div className="contact-grid">
          {/* Left — info */}
          <motion.div
            className="contact-info"
            initial={{ opacity: 0, x: -40 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.7, delay: 0.2 }}>
            <p className="contact-lead">
              Have a project in mind? Let's collaborate and bring your vision to life through the art of cinematic storytelling.
            </p>
            <div className="contact-links">
              {CONTACT_LINKS.map(cl => (
                <a
                  key={cl.id}
                  id={cl.id}
                  href={cl.href}
                  target={cl.href.startsWith('http') ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  className="contact-link-item"
                >
                  <div className="cl-icon">{cl.icon}</div>
                  <div className="cl-text">
                    <div className="cl-label">{cl.label}</div>
                    <div className="cl-value">{cl.value}</div>
                  </div>
                </a>
              ))}
            </div>
          </motion.div>

          {/* Right — form */}
          <motion.form
            className="contact-form"
            id="contact-form"
            onSubmit={handleSubmit}
            noValidate
            initial={{ opacity: 0, x: 40 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.7, delay: 0.3 }}>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="cf-name">Your Name <span className="req">*</span></label>
                <input id="cf-name" name="name" type="text"
                  value={form.name} onChange={handleChange}
                  placeholder="Arjun Sharma" autoComplete="name" />
              </div>
              <div className="form-group">
                <label htmlFor="cf-email">Email <span className="req">*</span></label>
                <input id="cf-email" name="email" type="email"
                  value={form.email} onChange={handleChange}
                  placeholder="arjun@example.com" autoComplete="email" />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="cf-project">Project Type</label>
              <select id="cf-project" name="project" value={form.project} onChange={handleChange}>
                <option value="">Select a service…</option>
                <option value="Wedding Film">Wedding Film</option>
                <option value="Brand Film / Commercial">Brand Film / Commercial</option>
                <option value="Music Video">Music Video</option>
                <option value="Corporate / Events">Corporate / Events</option>
                <option value="Social Media Content">Social Media Content</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="cf-message">Message <span className="req">*</span></label>
              <textarea id="cf-message" name="message" rows="4"
                value={form.message} onChange={handleChange}
                placeholder="Tell me about your project…" />
            </div>

            <motion.button
              id="contact-submit"
              type="submit"
              className="btn-primary btn-submit"
              disabled={sending}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
            >
              <span>{sending ? 'Sending…' : 'Send Message'}</span>
              <RiSendPlaneFill size={16} />
            </motion.button>

            {status && (
              <p className={`form-status ${isErr ? 'form-status--err' : 'form-status--ok'}`}>
                {status}
              </p>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
