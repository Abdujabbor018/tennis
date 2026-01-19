import React from 'react'
import './Club.css'
import Arrow1 from './img/Vector (5).png'
import Arrow2 from './img/Vector (6).png'
import ClubPng from './img/Rectangle 39 (9).png'
const Club = () => {
  return (
    <div>
      <div className="club" id='Club'>
        <div className="container">
          <div className="club-container">
            <div className="club-photo">
              <div className="club-photo-top">
                <h1 className="club-photo-text">
                  Фото кортов
                </h1>
                <div className="buttons">
                  <button className="club-button">
                    <img src={Arrow1} alt="" />
                  </button>
                  <button className="club-button">
                    <img src={Arrow2} alt="" />
                  </button>
                </div>
              </div>
              <div className="club-png">
              
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Club