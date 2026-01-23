import React, { useState } from 'react';
import { Link, useLocation } from "react-router-dom";
import { NavHashLink } from 'react-router-hash-link';
import './Navbar.css';
import Logo from './img/Logo.png';
import Play from './img/Play.png';
import Arrow from './img/Arrow.png';
import axios from "axios";

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [email, setEmail] = useState("");
    const location = useLocation();

    const toggleMenu = () => setIsOpen(!isOpen);
    const closeMenu = () => setIsOpen(false);

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        closeMenu();
    };

    const isHomePage = location.pathname === "/";
    const isNewsPage = location.pathname === "/news";
    const isAboutPage = location.pathname === "/club";

    const sendMessage = (e) => {
        e.preventDefault();

        const token = "8586580877:AAEazv2Y3aPuc9jNS6_ApbFDYgWfpiFf23k";
        const chat_id = 5258999486;
        const url = `https://api.telegram.org/bot${token}/sendMessage`;
        const text = `📧 Yangi obunachi:\nEmail: ${email}`;

        axios.post(url, { chat_id, text })
            .then(() => {
                alert("Ma'lumot Telegram botga yuborildi ✅");
                setEmail("");
                setIsModalOpen(false);
            })
            .catch(() => {
                alert("Xatolik yuz berdi ❌");
            });
    };

    return (
        <>
            <div className="navbar">
                <div className="container">
                    <div className="navbar-container">
                        <NavHashLink smooth to="/#top" className="navbar-logo" onClick={scrollToTop}>
                            <img src={Logo} alt="Logo" />
                        </NavHashLink>

                        <div className={`navbar-burger ${isOpen ? 'active' : ''}`} onClick={toggleMenu}>
                            <span></span><span></span><span></span>
                        </div>

                        <ul className={`navbar-list ${isOpen ? 'open' : ''}`}>
                            <li><NavHashLink smooth to="/#top" className="navbar-link" onClick={scrollToTop}>Главная</NavHashLink></li>
                            <li><Link to="/club" className="navbar-link" onClick={closeMenu}>О клубе</Link></li>
                            <li><Link to="/news" className="navbar-link" onClick={closeMenu}>Новости</Link></li>
                            <li><NavHashLink smooth to="/#Pricing" className="navbar-link" onClick={closeMenu}>Услуги</NavHashLink></li>
                            <li><NavHashLink smooth to="/#Info" className="navbar-link" onClick={closeMenu}>Спортивный клуб</NavHashLink></li>
                            <li><NavHashLink smooth to="/#Section" className="navbar-link" onClick={closeMenu}>Галерея</NavHashLink></li>
                            <li><NavHashLink smooth to="/#Pricing" className="navbar-link" onClick={closeMenu}>Цены</NavHashLink></li>
                            <li><NavHashLink smooth to="/" className="navbar-link" onClick={closeMenu}>Контакты</NavHashLink></li>
                        </ul>

                        <button className="navbar-modal" onClick={() => setIsModalOpen(true)}>
                            Регистрация
                        </button>
                    </div>
                </div>
            </div>

            {isHomePage && (
                <div className="header" id="top">
                    <div className="container">
                        <div className="header-container">
                            <h1 className="header-text">
                                Петербургский <br /> теннисный <br /> клуб имени М.А. Пасечникова
                            </h1>
                            <div className="header-video">
                                <img src={Play} alt="Play" />
                                <h6 className="header-video-text">Посмотрите видео <br /> о нашем клубе</h6>
                            </div>
                            <div className="header-cards">
                                <div className="header-card">
                                    <h6 className="header-card-text">Услуги</h6>
                                    <h4 className="header-card-type">Аренда корта</h4>
                                    <img className='arrow-png' src={Arrow} alt="Arrow" />
                                </div>
                                <div className="header-card">
                                    <h6 className="header-card-text">Услуги</h6>
                                    <h4 className="header-card-type">Детский теннис</h4>
                                    <img className='arrow-png' src={Arrow} alt="Arrow" />
                                </div>
                                <div className="header-card">
                                    <h6 className="header-card-text">Услуги</h6>
                                    <h4 className="header-card-type">Сборы команд</h4>
                                    <img className='arrow-png' src={Arrow} alt="Arrow" />
                                </div>
                                <div className="header-card">
                                    <h6 className="header-card-text">Услуги</h6>
                                    <h4 className="header-card-type">Расписание</h4>
                                    <img className='arrow-png' src={Arrow} alt="Arrow" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {isNewsPage && (
                <div className="inner-header">
                    <div className="container">
                        <h1 className="inner-header-title">Новости</h1>
                    </div>
                </div>
            )}

            {isAboutPage && (
                <div className="inner-header about-header">
                    <div className="container">
                        <h1 className="inner-header-title">О клубе</h1>
                    </div>
                </div>
            )}

            {isModalOpen && (
                <div className="modal-overlay" onClick={() => setIsModalOpen(false)}>
                    <form className="modal" onClick={(e) => e.stopPropagation()} onSubmit={sendMessage}>
                        <h2>Регистрация</h2>
                        <input
                            type="email"
                            placeholder="Email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                  
                        <button type="submit"><span>Отправить в Telegram</span></button>
                    </form>
                </div>
            )}
        </>
    );
};

export default Navbar;
