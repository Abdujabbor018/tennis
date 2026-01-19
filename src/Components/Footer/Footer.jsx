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
                                <Link to="/#Club" className="footer-link">О клубе</Link>
                            </li>
                            <li className="footer-item">
                                <Link to="/#News" className="footer-link">Новости</Link>
                            </li>
                            <li className="footer-item">
                                <Link to="/#Pricing" className="footer-link">Услуги</Link>
                            </li>
                            <li className="footer-item">
                                <Link to="/#Info" className="footer-link">Спортивный клуб</Link>
                            </li>
                            <li className="footer-item">
                                <Link to="/#Section" className="footer-link">Галерея</Link>
                            </li>
                            <li className="footer-item">
                                <Link to="/#Pricing" className="footer-link">Цены</Link>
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