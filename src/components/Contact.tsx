'use client';

import { useState } from 'react';
import Section from './Section';
import SectionHeader from './SectionHeader';

const contactInfo = [
  {
    title: 'Email',
    value: 'faridsavarudin@gmail.com',
    link: 'mailto:faridsavarudin@gmail.com',
  },
  {
    title: 'Phone',
    value: '+62 853-5349-8964',
    link: 'tel:+6285353498964',
  },
  {
    title: 'Location',
    value: 'Bandung, Indonesia',
    link: '#',
  },
];

const socialLinks = [
  { name: 'GitHub', link: 'https://github.com/faridsavarudin' },
  { name: 'LinkedIn', link: 'https://linkedin.com/in/farid-savarudin' },
];

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState('');

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(formData.subject || `Message from ${formData.name}`);
    const body = encodeURIComponent(`${formData.message}\n\n${formData.name} <${formData.email}>`);
    setStatus('opened');
    window.location.href = `mailto:faridsavarudin@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <Section id="contact">
      <SectionHeader eyebrow="Contact" title="Get in touch" intro="Open to hybrid and remote roles. Write, call or send a message below." />

      <div className="contact">
        <div className="contact__aside">
          <ul className="contact__list">
            {contactInfo.map((item) => (
              <li key={item.title}>
                {item.link === '#' ? (
                  <div>
                    <span className="k">{item.title}</span>
                    <span className="v">{item.value}</span>
                  </div>
                ) : (
                  <a href={item.link}>
                    <span className="k">{item.title}</span>
                    <span className="v">{item.value}</span>
                  </a>
                )}
              </li>
            ))}
            {socialLinks.map((social) => (
              <li key={social.name}>
                <a href={social.link} target="_blank" rel="noopener noreferrer">
                  <span className="k">{social.name}</span>
                  <span className="v">{social.link.replace('https://', '')}</span>
                </a>
              </li>
            ))}
          </ul>
          <p className="contact__note">
            Open to hybrid and remote roles from Bandung. Email is the quickest way to reach me; the form opens your mail app with the message filled in.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="form">
          <div className="field">
            <label htmlFor="name">Name</label>
            <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} required placeholder="Your name" />
          </div>
          <div className="field">
            <label htmlFor="email">Email</label>
            <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} required placeholder="your.email@example.com" />
          </div>
          <div className="field">
            <label htmlFor="subject">Subject</label>
            <input type="text" id="subject" name="subject" value={formData.subject} onChange={handleChange} required placeholder="Subject" />
          </div>
          <div className="field">
            <label htmlFor="message">Message</label>
            <textarea id="message" name="message" value={formData.message} onChange={handleChange} required rows={5} placeholder="Your message" />
          </div>

          <button type="submit" className="btn btn--primary">Send by email</button>

          <p aria-live="polite">
            {status === 'opened' && (
              <span className="notice">
                Your email app should open with the message filled in. If nothing opens, write to
                faridsavarudin@gmail.com directly.
              </span>
            )}
          </p>
        </form>
      </div>
    </Section>
  );
}
