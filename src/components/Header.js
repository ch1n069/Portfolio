import React, { useCallback, useEffect, useState } from "react";
import Icon from "./Icon";
import { profile } from "../content";
import { useScrolledPast } from "../hooks";

const links = [
  { href: "#work", label: "Work" },
  { href: "#about", label: "About" },
];

// Header tint for each section, like the page "changing rooms" as you scroll.
const tints = {
  about: "pink",
  process: "mint",
  services: "pink",
  tools: "mint",
};

const Header = ({ active, onResume, onContact, onA11y, a11yOpen }) => {
  const [open, setOpen] = useState(false);
  // Dark over the hero and footer, light over the page.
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

  const run = (fn) => () => {
    setOpen(false);
    fn();
  };

  return (
    <header
      className={`header ${light ? "header--light" : ""}`}
      data-tint={light ? tints[active] || "cream" : undefined}
    >
      <nav className="header__inner container" aria-label="Main">
        <a href="#top" className="logo" onClick={() => setOpen(false)}>
          <span className="logo__mark" aria-hidden="true">
            &lt;/&gt;
          </span>
          {profile.name}
        </a>

        <div className="header__right">
          <ul className={`nav ${open ? "nav--open" : ""}`} id="main-menu">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="nav__link" onClick={() => setOpen(false)}>
                  {l.label}
                </a>
              </li>
            ))}
            <li>
              <button className="nav__link nav__link--btn" onClick={run(onResume)}>
                Resume
              </button>
            </li>
            <li>
              <button className="nav__link nav__link--btn" onClick={run(onContact)}>
                Contact
              </button>
            </li>
          </ul>

          <button
            className="icon-btn a11y-trigger"
            aria-label="Accessibility"
            aria-expanded={a11yOpen}
            aria-controls="a11y-panel"
            onClick={onA11y}
          >
            <Icon name="access" size={20} />
          </button>

          <button
            className="icon-btn nav__toggle"
            aria-expanded={open}
            aria-controls="main-menu"
            aria-label={open ? "Close menu" : "Menu"}
            onClick={() => setOpen(!open)}
          >
            <Icon name={open ? "close" : "menu"} size={20} />
          </button>
        </div>
      </nav>
    </header>
  );
};

export default Header;
