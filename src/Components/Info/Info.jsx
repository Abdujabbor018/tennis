import React from 'react'
import './Info.css'
import Img from './img/Rectangle 45.png'
const Info = () => {
    return (
        <>
            <div className="info" id='Info'>
                <div className="container">
                    <div className="info-container">
                        <img className='info-img' src={Img} alt="" />
                        <div className="info-texts">
                            <h1 className="info-text">
                                Спортивный клуб
                            </h1>
                            <p className="info-text2">
                                Imperdiet lorem ipsum, pulvinar aliquet sit ultricies in sit turpis. Ultricies erat pretium risus quam tincidunt non viverra porttitor. Sollicitudin enim nunc in nisi donec vel. Blandit mauris vitae amet aliquet ultrices mauris pellentesque. Non ipsum commodo, sit mi sit netus aenean nisl. Donec sit pellentesque enim, vestibulum. <br />
                                <br />
                                Condimentum hac adipiscing purus in augue nisi. Convallis ut nisi.
                            </p>
                            <ul className="info-list">Ornare orci ut dictum nulla fames.
                                <div className="info-item">
                                    <div className="purple-box"></div>
                                    <p className="info-list-text">
                                        Euismod diam, vel venenatis bibendum sodales sem hendrerit <br /> vulputate sagittis.
                                    </p>
                                </div>
                                <div className="info-item">
                                    <div className="purple-box"></div>
                                    <p className="info-list-text">
                                        Nisl senectus sed malesuada donec. Interdum malesuada <br /> bibendum imperdiet elementum auctor vitae in.

                                    </p>
                                </div>
                                <div className="info-item">
                                    <div className="purple-box"></div>
                                    <p className="info-list-text">
                                        Quam purus ornare dictum pharetra. Sed viverra tellus <br /> sollicitudin urna, sagittis.

                                    </p>
                                </div>
                                <div className="info-item">
                                    <div className="purple-box"></div>
                                    <p className="info-list-text">
                                        Scelerisque urna senectus commodo, nam. Donec nibh <br /> tempus imperdiet nisi, tincidunt mus egestas nisl nullam.
                                    </p>
                                </div>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Info


