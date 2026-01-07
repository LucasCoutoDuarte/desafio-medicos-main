import { useState } from "react";
import styles from "./header.module.scss";
import logo from "../../assets/logo.png";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className={styles.header}>
      <div className={styles.boxLogo}>
        <img src={logo} alt="Logo" />
        <h1>Médicos & Dentistas</h1>
      </div>

      <button
        className={styles.menuButton}
        onClick={() => setMenuOpen(!menuOpen)}
      >
        ☰
      </button>

      <nav className={`${styles.nav} ${menuOpen ? styles.navOpen : ""}`}>
        <a href="#">Home</a>
        <a href="#">Seja Voluntário</a>
      </nav>
    </header>
  );
}
