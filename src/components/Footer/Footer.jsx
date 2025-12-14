import styles from "./Footer.module.css";
import energyImg from "../../assets/energy_bg.png";
import constructionImg from "../../assets/construction_bg.png";
import lifeScienceImg from "../../assets/lifeScience_bg.png";
import healthcareImg from "../../assets/healthcare_bg.png";
import financeImg from "../../assets/finance_bg.png";
import technologyImg from "../../assets/technology_bg.png";
import vectorImg from "../../assets/vector_bg.png";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.card}>
        <h3 className={styles.title}>About avua</h3>

        <p className={styles.desc}>
          avua is an AI-powered hiring platform connecting talented
          professionals with over{" "}
          <strong>1 million active job opportunities worldwide</strong>. Our
          mission is to transform the recruitment experience by addressing the
          challenges of the global hiring landscape—making it faster, smarter,
          and more personalized for both candidates and employers. We specialize
          in six key sectors
        </p>

        <div className={styles.sectors}>
          <Sector label="Energy" icon={energyImg} />
          <Sector label="Construction" icon={constructionImg} />
          <Sector label="Life Sciences" icon={lifeScienceImg} />
          <Sector label="Healthcare" icon={healthcareImg} />
          <Sector label="Finance" icon={financeImg} />
          <Sector label="IT & Technology" icon={technologyImg} />
        </div>

        <div className={styles.highlight}>
          <span className={styles.vectorImg}>
            <img src={vectorImg} alt="vector icon" />
          </span>
          <p>
            With avua, you'll receive{" "}
            <strong>
              personalized job recommendations tailored to your skills,
              experience, and career goals
            </strong>
            , helping you find the right opportunity faster. Register today and
            take the next step in your career journey with avua!
          </p>
        </div>

        <button className={styles.cta}>Sign Up to avua Today →</button>
      </div>
    </footer>
  );
}

function Sector({ label, icon }) {
  return (
    <div className={styles.sector}>
      <img src={icon} className={styles.icon} alt={`${label} icon`} />
      {label}
    </div>
  );
}
