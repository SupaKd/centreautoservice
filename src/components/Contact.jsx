import { useState } from 'react';
import { Phone, Mail, MapPin, Clock, Send } from 'lucide-react';
import { GARAGE_INFO } from '../constants/garageData';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const subject = `Demande de contact - ${formData.name}`;
    const body = `Nom: ${formData.name}\nEmail: ${formData.email}\nTéléphone: ${formData.phone}\n\nMessage:\n${formData.message}`;
    
    window.location.href = `mailto:${GARAGE_INFO.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <section className="contact" id="contact">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Contactez-nous</h2>
          <p className="section-description">
            Une question ? Un devis ? Nous sommes à votre écoute
          </p>
        </div>

        <div className="contact-wrapper">
          <div className="contact-info">
            <h3 className="contact-info-title">Centre Auto Services</h3>
            
            <div className="contact-info-items">
              <ContactInfoItem 
                icon={MapPin} 
                text={GARAGE_INFO.address} 
              />
              <ContactInfoItem 
                icon={Phone} 
                text={GARAGE_INFO.phone}
                href={`tel:${GARAGE_INFO.phone}`}
              />
              <ContactInfoItem 
                icon={Mail} 
                text={GARAGE_INFO.email}
                href={`mailto:${GARAGE_INFO.email}`}
              />
              <ContactInfoItem 
                icon={Clock} 
                text={GARAGE_INFO.hours} 
              />
            </div>

            <div className="contact-map">
              <iframe
  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2732.247408502814!2d5.641720315608857!3d46.24461064109145!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x478cbd00147332c3%3A0x8244b2e6ea2d5eff!2sCentre%20Auto%20Services!5e0!3m2!1sfr!2sfr!4v1704800000000"
  width="100%"
                height="250"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                title="Centre Auto Services"
              ></iframe>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name" className="form-label">Nom complet</label>
              <input
                type="text"
                id="name"
                name="name"
                className="form-input"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="email" className="form-label">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                className="form-input"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="phone" className="form-label">Téléphone</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                className="form-input"
                value={formData.phone}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="message" className="form-label">Message</label>
              <textarea
                id="message"
                name="message"
                className="form-textarea"
                rows="5"
                value={formData.message}
                onChange={handleChange}
                required
              ></textarea>
            </div>

            <button type="submit" className="btn btn-primary btn-full">
              <Send size={20} />
              Envoyer le message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

function ContactInfoItem({ icon: Icon, text, href }) {
  const content = (
    <>
      <Icon size={20} />
      <span>{text}</span>
    </>
  );

  if (href) {
    return (
      <a href={href} className="contact-info-item contact-info-link">
        {content}
      </a>
    );
  }

  return <div className="contact-info-item">{content}</div>;
}