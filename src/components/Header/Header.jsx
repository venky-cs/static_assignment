import { useState } from "react";
import styles from "./Header.module.css";
import logo from "../../assets/avua_logo.png";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <header className={styles.header}>
        <div className={styles.container}>
          {/* Left */}
          <div className={styles.left}>
            <img src={logo} alt="avua logo" className={styles.logo} />

            {/* Desktop Nav */}
            <nav className={styles.navDesktop}>
              <NavItem label="Products" />
              <NavItem label="Applicant" />
              <NavItem label="Job Openings" active />
            </nav>
          </div>

          {/* CTA */}
          <button className={styles.cta}>Sign up to avua today</button>

          {/* Mobile Menu Icon */}
          <button className={styles.menuBtn} onClick={() => setOpen(!open)}>
            ☰
          </button>
        </div>
      </header>

      {/* Mobile Menu */}
      {open && (
        <div className={styles.mobileMenu}>
          <a className={styles.mobileLink}>Employer</a>
          <a className={styles.mobileLink}>Applicant</a>
          <a className={`${styles.mobileLink} ${styles.mobileActive}`}>
            Job Openings
          </a>

          <button className={styles.mobileCta}>Sign up to avua today</button>
        </div>
      )}
    </>
  );
}

function NavItem({ label, active }) {
  return (
    <div className={styles.navItem}>
      <a className={`${styles.navLink} ${active ? styles.active : ""}`}>
        {label}
        <span className={styles.underline} />
      </a>
    </div>
  );
}
