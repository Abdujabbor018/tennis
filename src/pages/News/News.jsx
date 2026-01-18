import React from 'react'
import './News.css'
import Card1 from './img/Card1.png'
import Card2 from './img/Card2.png'
import Card3 from './img/Card3.png'
import Card4 from './img/Card4.png'
import Card5 from './img/Card5.png'
import Card6 from './img/Card6.png'
const News = () => {
    return (
        <div className='news' id='news'>
            <div className="container">
                <div className="news-container">
                    <div className="news-card">
                        <img src={Card1} alt="" className="news-card-img" />
                        <p className="news-card-date">
22 июля 2022 года
                        </p>
                        <h2 className="news-card-text">
Consequat consequat augue quis urna arcu scelerisque ac montes, sed. Arcu orci quam lectus orci in.
                        </h2>
                        <button className="news-card-button">
                            Подробнее
                        </button>
                    </div>
                    <div className="news-card">
                        <img src={Card2} alt="" className="news-card-img" />
                        <p className="news-card-date">
4 апреля 2022 года
                        </p>
                        <h2 className="news-card-text">
Suspendisse orci fermentum congue enim risus velit neque. Mi.
                        </h2>
                        <button className="news-card-button second-button">
                            Подробнее
                        </button>
                    </div>
                    <div className="news-card">
                        <img src={Card3} alt="" className="news-card-img" />
                        <p className="news-card-date">
30 ноября 2021 года
                        </p>
                        <h2 className="news-card-text">
Interdum proin amet nibh tortor sed vulputate mattis. Ridiculus porta ipsum neque ut vel vitae et.
                        </h2>
                        <button className="news-card-button">
                            Подробнее
                        </button>
                    </div>
                    <div className="news-card">
                        <img src={Card4} alt="" className="news-card-img" />
                        <p className="news-card-date">
22 июля 2022 года
                        </p>
                        <h2 className="news-card-text">
Nisl tempor vel tempor adipiscing id nulla magnis ut ultrices. Malesuada metus et in blandit.
                        </h2>
                        <button className="news-card-button">
                            Подробнее
                        </button>
                    </div>
                    <div className="news-card">
                        <img src={Card5} alt="" className="news-card-img" />
                        <p className="news-card-date">
22 июля 2022 года
                        </p>
                        <h2 className="news-card-text">
Libero fermentum pretium sed orci nunc, sagittis mollis lacus dolor. Tincidunt et enim sed ac faucibus.
                        </h2>
                        <button className="news-card-button">
                            Подробнее
                        </button>
                    </div>
                    <div className="news-card">
                        <img src={Card6} alt="" className="news-card-img" />
                        <p className="news-card-date">
22 июля 2022 года
                        </p>
                        <h2 className="news-card-text">
Netus hendrerit tortor laoreet duis proin nulla faucibus ultricies. Et urna fringilla nunc, metus nec. 
                        </h2>
                        <button className="news-card-button">
                            Подробнее
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default News