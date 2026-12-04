import { profile } from '../data/portfolio';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <span>&copy; {new Date().getFullYear()} {profile.name}. All rights reserved.</span>
        <span>All content and images on this site are my own work.</span>
      </div>
    </footer>
  );
}
