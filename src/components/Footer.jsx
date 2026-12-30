import { Clock, Facebook, Instagram, Mail, MapPin, Music2, Phone } from "lucide-react";
import { restaurant } from "../config/site.js";

const { address, phone, email, hours, social } = restaurant;

const CONTACT = [
  { icon: MapPin, value: address, placeholder: "Address coming soon" },
  { icon: Phone, value: phone, placeholder: "Phone number coming soon", href: phone && `tel:${phone.replace(/\s/g, "")}` },
  { icon: Mail, value: email, placeholder: "Email coming soon", href: email && `mailto:${email}` },
  { icon: Clock, value: hours, placeholder: "Opening hours coming soon" },
];

const SOCIAL = [
  { icon: Instagram, name: "Instagram", href: social.instagram },
  { icon: Facebook, name: "Facebook", href: social.facebook },
  { icon: Music2, name: "TikTok", href: social.tiktok },
];

export default function Footer() {
  return (
    <footer id="visit" className="footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <img src="/images/saafi-logo-small.webp" alt="SAAFI Coffee • Kitchen logo" loading="lazy" width="400" height="399" />
          <div>
            <p className="footer-name">{restaurant.name}</p>
            <p>{restaurant.tagline}</p>
          </div>
        </div>
        <nav aria-label="Footer">
          <h2>Explore</h2>
          <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#menu">Our Menu</a></li>
            <li><a href="#story">Our Story</a></li>
            <li><a href="#qr-code">Table QR code</a></li>
          </ul>
        </nav>
        <div>
          <h2>Visit Us</h2>
          <ul className="footer-contact">
            {CONTACT.map(({ icon: Icon, value, placeholder, href }) => (
              <li key={placeholder}>
                <Icon size={17} aria-hidden="true" />
                {href ? <a href={href}>{value}</a> : <span className={value ? "" : "is-placeholder"}>{value || placeholder}</span>}
              </li>
            ))}
          </ul>
          <ul className="footer-social">
            {SOCIAL.map(({ icon: Icon, name, href }) => (
              <li key={name}>
                {href
                  ? <a href={href} target="_blank" rel="noreferrer" aria-label={name}><Icon size={19} /></a>
                  : <span role="img" aria-label={`${name}, link coming soon`} title={`${name}: coming soon`}><Icon size={19} /></span>}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <p className="container footer-legal">© {new Date().getFullYear()} {restaurant.name}. All rights reserved. <a href="/photo-credits.html">Photo credits</a></p>
    </footer>
  );
}
