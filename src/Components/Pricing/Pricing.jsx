import React from 'react'
import './Pricing.css'
import Arrow from './img/Vector (5).png'
import ArrowRight from './img/Vector (6).png'
const Pricing = () => {
  return (
    <div>
        <div className="pricing">
            <div className="container">
                <div className="pricing-container">
                    <div className="pricing-left">
                        <h1 className="pricing-left-text">
Цены и абонементы
                        </h1>
                        <button className="pricing-left-button"><span>Зимний сезон 2021-2022</span> <img src={Arrow} alt="" /></button>
                        <button className="pricing-left-button">Абонементы<img src={Arrow} alt="" /></button>
                        <button className="pricing-left-button">Скидки<img src={Arrow} alt="" /></button>
                        <button className="pricing-left-button">Дополнительные услуги<img src={Arrow} alt="" /></button>
                    </div>
                    <div className="pricing-right" id='Pricing'>
                        <div className="pricing-right-top">
                            <h1 className="pricing-right-text">
                                Услуги
                            </h1>
                            <div className="pricing-right-buttons">

                            <button className='pricing-right-button'><img src={Arrow} alt="" /></button>
                            <button className='pricing-right-button'><img src={ArrowRight} alt="" /></button>
                            </div>
                        </div>
                        <div className="pricing-right-bottom">
                            <h1 className="pricing-right-bottom-text">Уютное кафе</h1>
                        </div>
                        
                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Pricing