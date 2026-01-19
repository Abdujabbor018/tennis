import React from 'react';
import { Link, useLocation } from "react-router-dom";
import { NavHashLink } from 'react-router-hash-link';
import './Navbar.css';
import Logo from './img/Logo.png';
import Youtube from './img/Youtube.png';
import Wk from './img/Wk.png';
import Play from './img/Play.png';
import Arrow from './img/Arrow.png';


const Navbar = () => {
    
    const location = useLocation();
    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    };

    const isHomePage = location.pathname === "/";
    const isNewsPage = location.pathname === "/news";
    const isAboutPage = location.pathname === "/club";

    return (
        <>
            <div className="navbar">
                <div className="container">
                    <div className="navbar-container">
                        <NavHashLink smooth to="/#top" className="navbar-logo" onClick={scrollToTop}>
                            <img src={Logo} alt="Logo" />
                        </NavHashLink>
                        <ul className="navbar-list">
                            <li className="navbar-item"><NavHashLink smooth to="/#top" className="navbar-link" onClick={scrollToTop}>Главная</NavHashLink></li>
                            <li className="navbar-item"><Link to="/club" className="navbar-link">О клубе</Link></li>
                            <li className="navbar-item"><Link to="/news" className="navbar-link">Новости</Link></li>
                            <li className="navbar-item"><NavHashLink smooth to="/#Pricing" className="navbar-link">Услуги</NavHashLink></li>
                            <li className="navbar-item"><NavHashLink smooth to="/#Info" className="navbar-link">Спортивный клуб</NavHashLink></li>
                            <li className="navbar-item"><NavHashLink smooth to="/#Section" className="navbar-link">Галерея</NavHashLink></li>
                            <li className="navbar-item"><NavHashLink smooth to="/#Pricing" className="navbar-link">Цены</NavHashLink></li>
                            <li className="navbar-item"><NavHashLink smooth to="/contacts" className="navbar-link">Контакты</NavHashLink></li>
                        </ul>
                        <ul className="navbar-social">
                            <li className="navbar-social-item"><img src={Youtube} alt="Youtube" className="navbar-social-img" /></li>
                            <li className="navbar-social-item"><img src={Wk} alt="Wk" className="navbar-social-img" /></li>
                        </ul>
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
        </>
    );
};

export default Navbar;