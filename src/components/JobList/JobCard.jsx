import styles from "./JobList.module.css";

export default function JobCard() {
  return (
    <div className={styles.card}>
      <div className={styles.cardTop}>
        <div className={styles.company}>
          <div className={styles.logo}>M</div>
          <div>
            <h4>Data Engineer at Microsoft</h4>
            <p>Microsoft</p>
          </div>
        </div>

        <span className={styles.posted}>Posted in last 24 hours</span>
      </div>

      <div className={styles.meta}>
        <span>📍 Manchester M24 4DL, United Kingdom</span>
        <span>⏱ Full Time</span>
        <span>🔁 Hybrid</span>
        <span>🏢 IT Sector</span>

        <button className={styles.viewBtn}>View job</button>
      </div>

      <p className={styles.desc}>
        We’re looking for a talented Product Designer to join our team and help
        shape intuitive, user-centered digital experiences. In this role, you’ll
        collaborate closely with product managers, engineers, and other...
      </p>
    </div>
  );
}
