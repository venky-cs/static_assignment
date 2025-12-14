import styles from "./JobList.module.css";
import companyLogo from "../../assets/company_logo.png";
import locationImg from "../../assets/location.png";
import timerImg from "../../assets/timer.png";
import navigationImg from "../../assets/navigation.png";
import sectorImg from "../../assets/sector.png";
import descriptionImg from "../../assets/description.png";

export default function JobCard() {
  return (
    <div className={styles.card}>
      <div className={styles.cardTop}>
        <div className={styles.company}>
          <div className={styles.logo}>
            <img
              className={styles.logo_img}
              src={companyLogo}
              alt="company logo"
            />
          </div>
          <div>
            <h4>Data Engineer at Microsoft</h4>
            <p>Microsoft</p>
          </div>
        </div>

        <span className={styles.posted}>Posted in last 24 hours</span>
      </div>

      <div className={styles.meta}>
        <span>
          <span className={styles.meta_img_wrapper}>
            <img
              className={styles.meta_img_location}
              src={locationImg}
              alt="location img"
            />{" "}
          </span>
          Manchester M24 4DL, United Kingdom
        </span>
        <span>
          {" "}
          <span className={styles.meta_img_wrapper}>
            <img
              className={styles.meta_img_location}
              src={timerImg}
              alt="timer img"
            />{" "}
          </span>{" "}
          Full Time
        </span>
        <span>
          <span className={styles.meta_img_wrapper}>
            <img
              className={styles.meta_img_location}
              src={navigationImg}
              alt="navigation img"
            />{" "}
          </span>{" "}
          Hybrid
        </span>
        <span>
          <span className={styles.meta_img_wrapper}>
            <img
              className={styles.meta_img_location}
              src={sectorImg}
              alt="sector img"
            />{" "}
          </span>{" "}
          IT Sector
        </span>

        <button className={styles.viewBtn}>View job</button>
      </div>

      <div className={styles.divider} />
      <p className={styles.desc}>
        <img
          className={styles.desc_img}
          src={descriptionImg}
          alt="description icon"
        />
        We’re looking for a talented Product Designer to join our team and help
        shape intuitive, user-centered digital experiences. In this role, you’ll
        collaborate closely with product managers, engineers, and other...
      </p>
    </div>
  );
}
