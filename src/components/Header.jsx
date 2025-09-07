import React from 'react';
import search from "../assets/assets/search.svg";
import menu from "../assets/assets/menu.svg";
import "./Header.css";

const Header = () => {

  const handleScroll = (e, targetId) => {
    e.preventDefault();
    const target = document.getElementById(targetId);
    if(target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header>
      <nav className="header__nav">
        <div className="header__logo">
          <h4 data-aos="fade-down">Sushiman</h4>
          <div className="header__logo-overlay"></div>
        </div>

        <ul className="header__menu" data-aos="fade-down">
          <li><a href="#menu" onClick={(e) => handleScroll(e, "menu")}>Menù</a></li>
          <li><a href="#food" onClick={(e) => handleScroll(e, "food")}>Cibi</a></li>
          <li><a href="#services" onClick={(e) => handleScroll(e, "services")}>Servizi</a></li>
          <li><a href="#about" onClick={(e) => handleScroll(e, "about")}>Chi Siamo</a></li>
          <li><img src={search} alt="cerca" /></li>
        </ul>

        <ul className="header__menu-mobile" data-aos="fade-down">
          <li><img src={menu} alt="menu" /></li>
        </ul>
      </nav>
    </header>
  );
}

export default Header;
