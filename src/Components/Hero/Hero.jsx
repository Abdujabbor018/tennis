import React from 'react'
import Card1 from './img/Card.png'
import Card2 from './img/Card2.png'
import Card3 from './img/Card3.png'
import './Hero.css'

const Hero = () => {
  return (
    <div className="hero">
      <div className="container">
        <div className="hero-container">

          <div className="hero-card1" style={{backgroundImage: `url(${Card1})`}}>
            <h1 className="hero-card-text">
              5 летних <br /> грунтовых кортов
            </h1>
          </div>

          <div className="hero-card2" style={{backgroundImage: `url(${Card2})`}}>
            <h1 className="hero-card-text">
              Зал с покрытием <br /> “Искусственная трава”
            </h1>
          </div>

          <div className="hero-card3" style={{backgroundImage: `url(${Card3})`}}>
            <h1 className="hero-card-text">
              Зал с покрытием <br /> “Хард”
            </h1>
          </div>

        </div>
      </div>
    </div>
  )
}

export default Hero
