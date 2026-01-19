import React, { useRef } from 'react';
import Slider from 'react-slick';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import './Section.css';
import Left from './img/left.png';
import Right from './img/right.png';
import Section1 from './img/section1.png';
import Section2 from './img/section2.png';
import Section3 from './img/section3.png';
import Section4 from './img/section4.png';
import Section5 from './img/section5.png';
import Section6 from './img/section6.png';
const Section = () => {
  const sliderRef = useRef(null);
  const coaches = [
    { img: Section1, name: "Pulvinar \n aliquam", info: "Arcu elit massa amet turpis vel \n consequat pellentesque sit." },
    { img: Section2, name: "Pretium \n odio", info: "Bibendum aliquam volutpat \n nisl a duis in nisi. In sed \n commodo lorem morbi quis." },
    { img: Section3, name: "Aliquet \n consectetur", info: "Id sapien sed nibh fermentum \n massa posuere ipsum. Diam in." },
    { img: Section4, name: "Blandit \n augue", info: "Scelerisque accumsan pretium \n justo, vitae elit. Dolor semper \n morbi sit auctor vel diam eros." },
    { img: Section5, name: "Lorem \n lacus", info: "Adipiscing amet, viverra \n dignissim egestas. Sed nibh \n egestas venenatis faucibus." },
    { img: Section6, name: "Sed \n erat", info: "Quis ullamcorper pretium \n lacus risus tellus dolor etiam." }
  ];
  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 1,
    arrows: false,
    autoplay: false,
    draggable: true,
    responsive: [
      { breakpoint: 1300, settings: { slidesToShow: 4 } },
      { breakpoint: 1024, settings: { slidesToShow: 3 } },
      { breakpoint: 768, settings: { slidesToShow: 2 } },
      { breakpoint: 480, settings: { slidesToShow: 1 } }
    ]
  };
  return (
    <div className="section" id='Section'>
      <div className="container">
        <div className="section-container">
          <div className="section-top">
            <h1 className="section-text">Тренерский состав</h1>
            <div className="section-buttons">
              <button className="section-button" onClick={() => sliderRef.current.slickPrev()}>
                <img src={Left} alt="prev" />
              </button>
              <button className="section-button" onClick={() => sliderRef.current.slickNext()}>
                <img src={Right} alt="next" />
              </button>
            </div>
          </div>
          <Slider ref={sliderRef} {...settings} className="section-cards">
            {coaches.map((item, index) => (
              <div key={index} className="section-card-wrapper">
                <div className="section-card">
                  <img src={item.img} alt="" className="section-card-img" />
                  <h1 className="section-card-name">
                    {item.name.split('\n').map((t, i) => <React.Fragment key={i}>{t}<br/></React.Fragment>)}
                  </h1>
                  <p className="section-card-info">
                    {item.info.split('\n').map((t, i) => <React.Fragment key={i}>{t}<br/></React.Fragment>)}
                  </p>
                </div>
              </div>
            ))}
          </Slider>
        </div>
      </div>
    </div>
  );
};

export default Section;