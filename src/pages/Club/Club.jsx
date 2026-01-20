import React from 'react'
import './Club.css'
import Arrow1 from './img/Vector (5).png'
import Arrow2 from './img/Vector (6).png'
import ClubPng from './img/Rectangle 39 (9).png'
import ClubInfoPng from './img/Rectangle 45 (2).png'
import Seven from './img/7.png'
import Four from './img/4.png'
import Three from './img/3.png'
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
                <button className="club-png-btn">Летний корт</button>
              </div>
            </div>

            <h1 className="club-h1">О клубе</h1>

            <div className="club-info">
              <img src={ClubInfoPng} alt="" className="club-info-png" />
              <div className="club-info-texts">
                <h1 className="club-info-text">
                  Петербургский теннисный клуб <br /> имени М.А. Пасечникова
                </h1>
                <p className="club-info-p">
                  Feugiat gravida proin arcu tellus ipsum posuere nisl, consectetur scelerisque. Posuere ipsum tellus <br /> dignissim etiam lorem ultrices risus viverra. Purus volutpat phasellus viverra vestibulum quis. Gravida <br /> pretium odio enim ut id tempus semper. Urna cum at in iaculis mauris at. Tellus, a euismod tincidunt eu orci faucibus. Mi faucibus pellentesque molestie nunc, et, tellus. Neque cras mattis dolor id. Maecenas <br /> vivamus tristique donec neque id convallis. Feugiat fusce at est at. <br />
                  Vitae nec eget blandit id nisl. Sit ac dictum lorem mauris posuere sit. Gravida commodo egestas <br /> pharetra, mi interdum. Ullamcorper pulvinar hac risus egestas fusce nunc. Vel auctor proin integer ut <br /> lacus, sed neque id dictum. At enim quis eu, mattis aliquet varius in eu venenatis. <br />
                  Quisque diam elit donec orci sed dolor. Neque sed sit tortor eget urna magna interdum feugiat ut. In <br /> purus rhoncus egestas euismod morbi. Ut velit facilisi in cras tempus turpis sapien ipsum, mattis. <br /> Tempor sit nulla ac lorem placerat congue. Nulla purus vestibulum suscipit pellentesque risus non.
                </p>
                <div className="club-info-cards">
                  <div className="club-info-card">
                    <img src={Seven} alt="" className="numbers" />
                    <h5 className="club-card-text">
                      Летних грунтовых <br /> кортов
                    </h5>
                  </div>
                  <div className="club-info-card">
                    <img src={Four} alt="" className="numbers" />
                    <h5 className="club-card-text">
                      Зимних корта с покрытием <br /> «искусственная трава»
                    </h5>
                  </div>
                  <div className="club-info-card">
                    <img src={Three} alt="" className="numbers" />
                    <h5 className="club-card-text">
                      Зимних корта с <br /> покрытием «hard»
                    </h5>
                  </div>
                </div>
              </div>
            </div>

            <div className="rules">
              <section class="rules-section">
                <div class="container">
                  <h2 class="rules-title">Правила</h2>

                  <div class="rules-content">
                    <div class="rules-menu">
                      <ol>
                        <li>Общие положения</li>
                        <li>Основные определения</li>
                        <li class="active">Порядок предоставления игрового времени на кортах</li>
                        <li>Оплата услуг</li>
                        <li>Правила поведения на территории и кортах</li>
                        <li>Прочие положения</li>
                      </ol>
                    </div>

                    <div class="rules-details">
                      <div class="rules-block">
                        <h3>3.1. ТК предоставляет Членам клуба:</h3>
                        <ul>
                          <li>Разовое посещение;</li>
                          <li>Абонементы с фиксированным временем;</li>
                          <li>Абонементы на 30 и 50 часов;</li>
                          <li>Индивидуальные занятия с тренером;</li>
                          <li>«Клуб любителей тенниса»;</li>
                          <li>Детские группы разных возрастов и уровня подготовки;</li>
                          <li>Взрослые группы</li>
                        </ul>
                      </div>

                      <div class="rules-block">
                        <h3>3.2. Минимальное время:</h3>
                        <ul class="dash-list">
                          <li>Разовое посещение — 60 минут;</li>
                          <li>Разовое посещения на летних кортах — 55 минут;</li>
                          <li>Абонемента — 30 часов;</li>
                          <li>Индивидуальное занятие с тренером — 1 час;</li>
                          <li>Занятия с тренером в группах (детских/взрослых) — согласно действующего расписания групп.</li>
                        </ul>
                      </div>
                      <div class="rules-block">
                        <h3>3.3. Игровое время на основании заявок (брони)</h3>
                        <ul class="dash-list">
                          <li>ТК предоставляет игровое время на основании заявок (брони) Членов клуба с учетом расписания работы корта, проведения <br />
                            соревнований, клубных мероприятий, производства ремонтно-профилактических работ. Бронирование игрового времени <br />
                            осуществляется через администратора ТК. Бронирование может производиться непосредственно в Комплексе, либо по <br />
                            телефону. 3.4 ТК не несет ответственности за сохранение расписания игрового времени за Членом клуба после окончания <br />
                            срока действия абонемента, а также в случае нарушения срока оплаты услуг. 3.5 Абонемент имеют право приобретать только <br /> Члены ТК. Приобретение абонементов тренерами запрещено. 3.6. Отмена игрового времени может производится не позднее 24 <br />
                            часов до начала занятия и отыгрываться в течение сезона на равноценном времени, либо, при желании, на более дорогом, с <br />
                            доплатой. Не отмененное вовремя занятие считается состоявшимся и оплачивается по текущему тарифу. 3.7. При проведении <br />
                            соревнований, Клубных мероприятиях, технических неисправностях, не позволяющих эксплуатацию кортов, ТК имеет право <br />
                            производить изменения в расписании. При этом ТК обязуется заблаговременно уведомить Члена клуба по телефону об <br />
                            изменении в расписании, а также предоставить возможность равнозначно компенсировать пропущенное игровое время в <br />
                            удобное для Члена клуба время с учетом занятости кортов. 3.8. Компенсация (обоюдно согласованное равноценное игровое <br />
                            время) для занятий в ТК предоставляется также в случаях:
                          </li>
                          <li>когда Член клуба заблаговременно (не менее суток) известил администратора ТК о невозможности посещения занятия;</li>
                          <li>неблагоприятных погодных условий для игры на открытых кортах, и невозможности предоставления закрытой площадки;</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </section>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Club