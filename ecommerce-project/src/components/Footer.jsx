import { Link } from 'react-router';
import { useState } from 'react';
import OmnivoLogo from '../assets/images/icons/Omnivo-logo.svg';
import './Footer.css';

export function Footer() {
    const [expandedSection, setExpandedSection] = useState(null);

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
        });
    };

    const toggleSection = (section) => {
        if (window.innerWidth <= 768) {
            setExpandedSection(expandedSection === section ? null : section);
        }
    };

    const currentYear = new Date().getFullYear();

    return (
        <footer className="footer">
            {/* Back to top curve with button */}
            <div className="footer-top-curve">
                <button 
                    className="back-to-top-button" 
                    onClick={scrollToTop}
                    aria-label="Back to top"
                >
                    Back to top
                </button>
            </div>

            {/* Main footer content */}
            <div className="footer-content">
                <div className="footer-inner">
                    {/* Brand column */}
                    <div className="footer-column footer-brand">
                        <img src={OmnivoLogo} alt="Omnivo" className="footer-logo" />
                        <p className="footer-tagline">Everything you love, in one place.</p>
                    </div>

                    {/* Shop column */}
                    <nav className={`footer-column ${expandedSection === 'shop' ? 'expanded' : ''}`} aria-label="Shop categories">
                        <h3 
                            className="footer-heading" 
                            onClick={() => toggleSection('shop')}
                            onKeyDown={(e) => e.key === 'Enter' && toggleSection('shop')}
                            tabIndex={window.innerWidth <= 768 ? 0 : -1}
                            role={window.innerWidth <= 768 ? 'button' : undefined}
                            aria-expanded={window.innerWidth <= 768 ? expandedSection === 'shop' : undefined}
                        >
                            Shop
                        </h3>
                        <ul className="footer-links">
                            <li><Link to="/?search=electronics">Electronics</Link></li>
                            <li><Link to="/?search=mobiles">Mobiles &amp; Accessories</Link></li>
                            <li><Link to="/?search=fashion">Fashion</Link></li>
                            <li><Link to="/?search=home">Home &amp; Kitchen</Link></li>
                            <li><Link to="/?search=beauty">Beauty &amp; Personal Care</Link></li>
                            <li><Link to="/?search=grocery">Grocery</Link></li>
                            <li><Link to="/?search=books">Books &amp; Stationery</Link></li>
                            <li><Link to="/?search=sports">Sports &amp; Fitness</Link></li>
                            <li><Link to="/?search=toys">Toys &amp; Baby Care</Link></li>
                        </ul>
                    </nav>

                    {/* Your Account column */}
                    <nav className={`footer-column ${expandedSection === 'account' ? 'expanded' : ''}`} aria-label="Your account">
                        <h3 
                            className="footer-heading"
                            onClick={() => toggleSection('account')}
                            onKeyDown={(e) => e.key === 'Enter' && toggleSection('account')}
                            tabIndex={window.innerWidth <= 768 ? 0 : -1}
                            role={window.innerWidth <= 768 ? 'button' : undefined}
                            aria-expanded={window.innerWidth <= 768 ? expandedSection === 'account' : undefined}
                        >
                            Your Account
                        </h3>
                        <ul className="footer-links">
                            <li><Link to="/orders">My Account</Link></li>
                            <li><Link to="/orders">Orders</Link></li>
                            <li><Link to="/checkout">Cart</Link></li>
                        </ul>
                    </nav>

                    {/* Help column */}
                    <div className={`footer-column ${expandedSection === 'help' ? 'expanded' : ''}`}>
                        <h3 
                            className="footer-heading"
                            onClick={() => toggleSection('help')}
                            onKeyDown={(e) => e.key === 'Enter' && toggleSection('help')}
                            tabIndex={window.innerWidth <= 768 ? 0 : -1}
                            role={window.innerWidth <= 768 ? 'button' : undefined}
                            aria-expanded={window.innerWidth <= 768 ? expandedSection === 'help' : undefined}
                        >
                            Help
                        </h3>
                        <ul className="footer-links">
                            <li><span className="footer-link-placeholder">Contact</span></li>
                            <li><span className="footer-link-placeholder">Shipping</span></li>
                            <li><span className="footer-link-placeholder">Returns</span></li>
                            <li><span className="footer-link-placeholder">FAQs</span></li>
                        </ul>
                    </div>

                    {/* Legal column */}
                    <div className={`footer-column ${expandedSection === 'legal' ? 'expanded' : ''}`}>
                        <h3 
                            className="footer-heading"
                            onClick={() => toggleSection('legal')}
                            onKeyDown={(e) => e.key === 'Enter' && toggleSection('legal')}
                            tabIndex={window.innerWidth <= 768 ? 0 : -1}
                            role={window.innerWidth <= 768 ? 'button' : undefined}
                            aria-expanded={window.innerWidth <= 768 ? expandedSection === 'legal' : undefined}
                        >
                            Legal
                        </h3>
                        <ul className="footer-links">
                            <li><span className="footer-link-placeholder">Privacy Policy</span></li>
                            <li><span className="footer-link-placeholder">Terms &amp; Conditions</span></li>
                        </ul>
                    </div>
                </div>

                {/* Decorative wordmark */}
                <div className="footer-wordmark" aria-hidden="true">Omnivo</div>
            </div>

            {/* Bottom bar */}
            <div className="footer-bottom">
                <div className="footer-inner">
                    <p className="footer-copyright">© {currentYear} Omnivo</p>
                </div>
            </div>
        </footer>
    );
}
