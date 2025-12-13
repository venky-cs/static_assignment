import styles from "./Footer.module.css";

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
          <Sector label="Energy" />
          <Sector label="Construction" />
          <Sector label="Life Sciences" />
          <Sector label="Healthcare" />
          <Sector label="Finance" />
          <Sector label="IT & Technology" />
        </div>

        <div className={styles.highlight}>
          <span>✨</span>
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

function Sector({ label }) {
  return (
    <div className={styles.sector}>
      <span className={styles.icon} />
      {label}
    </div>
  );
}
