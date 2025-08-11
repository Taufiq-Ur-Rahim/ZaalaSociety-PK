import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { Store } from "../../Utils/Store";

function Header() {
    const { state } = useContext(Store);
    const { ContactInfo } = state;

    return (
        <>
            <header className="main-header main-header-one">
                <div id="sticky-header" className="menu-area">
                    <div className="container">
                        <div className="menu-area__inner">
                            <div className="menu-wrap">
                                <nav className="menu-nav">
                                    <div className="logo-box-one">
                                        <Link to="/">
                                            <img width="180px" src="assets/img/resource/logo.png" alt="Logo" />
                                        </Link>
                                    </div>
                                    <div className="navbar-wrap main-menu">
                                        <ul className="navigation">
                                            <li><Link to="/">Home</Link></li>
                                            <li><Link to="/projects">Projects</Link></li>
                                            <li><Link to="/services">Services</Link></li>
                                            <li><Link to="/ai-models">AI Models</Link></li>
                                            <li><Link to="/about-us">About Us</Link></li>
                                            <li><Link to="/contact-us">Contact Us</Link></li>
                                        </ul>
                                    </div>
                                    <div className="menu-nav__right">
                                        <div className="contact-info-box-one">
                                            <div className="icon">
                                                <span className="icon-chat" />
                                            </div>
                                            <div className="text">
                                                <p>Need help?</p>
                                                <Link to={`tel:${ContactInfo?.contact_phone || '123456789'}`}>
                                                    {ContactInfo?.contact_phone || '123456789'}
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                </nav>
                            </div>
                        </div>
                    </div>
                </div>
            </header>
        </>
    );
}

export default Header;
