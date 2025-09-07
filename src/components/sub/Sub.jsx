import React from 'react'
import "./Sub.css"

const Sub = () => {
  return (
    <section className="subscription flex-center" id="services">
      <h2 data-aos="flip-down">
        Ricevi le offerte <br />
        direttamente nella tua inbox
      </h2>
      <p data-aos="fade-up">
        Iscriviti alla newsletter di Sushiman
      </p>

      <div className="subscription__form" data-aos="fade-up">
        <input type="email" placeholder="Inserisci la tua email" />
        <button>Iscriviti</button>
      </div>
    </section>
  )
}

export default Sub
