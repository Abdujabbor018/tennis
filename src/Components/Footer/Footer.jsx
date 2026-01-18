import React from 'react'
import { Link } from 'react-router-dom'
import './Footer.css'
import Youtube from './img/Group (5).png'
import Wk from './img/Vector (7).png'
import Tg from './img/Vector (8).png'

const Footer = () => {
    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    };

    return (
        <div>
            <div className="footer">
                <div className="container">
                    <div className="footer-container">
                        <p className="footer-text">
                            2022 © Все права защищены.
                        </p>
                        <ul className="footer-list">
                            <li className="footer-item">
                                <Link to="/" className="footer-link" onClick={scrollToTop}>Главная</Link>
                            </li>
                            <li className="footer-item">
                                <Link to="/about" className="footer-link">О клубе</Link>
                            </li>
                            <li className="footer-item">
                                <Link to="/news" className="footer-link">Новости</Link>
                            </li>
                            <li className="footer-item">
                                <Link to="/services" className="footer-link">Услуgi</Link>
                            </li>
                            <li className="footer-item">
                                <Link to="/kids" className="footer-link">Детский теннис</Link>
                            </li>
                            <li className="footer-item">
                                <Link to="/gallery" className="footer-link">Галерея</Link>
                            </li>
                            <li className="footer-item">
                                <Link to="/prices" className="footer-link">Цены</Link>
                            </li>
                            <li className="footer-item">
                                <Link to="/contacts" className="footer-link">Контакты</Link>
                            </li>
                        </ul>
                        <div className="footer-social">
                            <img src={Youtube} alt="Youtube" className="footer-social-img" />
                            <img src={Wk} alt="Wk" className="footer-social-img" />
                            <img src={Tg} alt="Telegram" className="footer-social-img" />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Footer