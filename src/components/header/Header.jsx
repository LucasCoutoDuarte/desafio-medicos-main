import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { FiMenu, FiX } from "react-icons/fi";
import S from "./header.module.scss";
import logo from "../../assets/logo.png";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    if (!menuOpen) return;

    const onKeyDown = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <header className={S.header}>
      <div className={S.inner}>
        <Link to="/" className={S.brand} onClick={closeMenu}>
          <img src={logo} alt="" width="36" height="36" />
          Médicos & Dentistas
        </Link>

        <button
          type="button"
          className={S.menuButton}
          aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={menuOpen}
          aria-controls="menu-principal"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <FiX aria-hidden="true" /> : <FiMenu aria-hidden="true" />}
        </button>

        <nav
          id="menu-principal"
          aria-label="Principal"
          className={`${S.nav} ${menuOpen ? S.navOpen : ""}`}
        >
          <NavLink to="/" end onClick={closeMenu}>
            Home
          </NavLink>
          <Link to="/#como-ajudar" onClick={closeMenu}>
            Como Ajudar
          </Link>
          <NavLink to="/voluntario" className={S.cta} onClick={closeMenu}>
            Seja Voluntário
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
