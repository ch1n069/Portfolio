import React, { useCallback, useEffect, useState } from "react";
import Icon from "./Icon";
import { profile } from "../content";
import { useScrolledPast } from "../hooks";

const links = [
  { href: "#work", label: "Work" },
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
];

const Header = () => {
  const [open, setOpen] = useState(false);
  // The header is dark over the hero and footer, light over the cream page.
  const heroEnd = useCallback(() => {
    const hero = document.getElementById("top");
    return hero ? hero.offsetHeight - 70 : 400;
  }, []);
  const footerStart = useCallback(() => {
    const footer = document.getElementById("contact");
    return footer ? footer.offsetTop - 70 : Infinity;
  }, []);
  const pastHero = useScrolledPast(heroEnd);
  const inFooter = useScrolledPast(footerStart);
  const light = pastHero && !inFooter;

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <header className={`header ${light ? "header--light" : ""}`}>
      <nav className="header__inner container" aria-label="Main">
        <a href="#top" className="logo" onClick={() => setOpen(false)}>
          <span className="logo__mark" aria-hidden="true">
            &lt;/&gt;
          </span>
          {profile.name}
        </a>

        <ul className={`nav ${open ? "nav--open" : ""}`} id="main-menu">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="nav__link" onClick={() => setOpen(false)}>
                {l.label}
              </a>
            </li>
          ))}
          <li>
            <a href={profile.cv} className="nav__cv" download>
              CV <Icon name="download" size={16} />
            </a>
          </li>
        </ul>

        <button
          className="nav__toggle"
          aria-expanded={open}
          aria-controls="main-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen(!open)}
        >
          <Icon name={open ? "close" : "menu"} size={22} />
        </button>
      </nav>
    </header>
  );
};

export default Header;
