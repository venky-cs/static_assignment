import styles from "./JobSearch.module.css";
import jobImg from "../../assets/cv_score.png";
import searchImg from "../../assets/search.png";

export default function JobSearch() {
  return (
    <section className={styles.job}>
      <div className={styles.grid}>
        {/* Left */}
        <div className={styles.left}>
          <h1 className={styles.title}>Discover Your Next Career Move</h1>

          <p className={styles.subtitle}>
            Explore new opportunities, updated daily
          </p>

          <div className={styles.searchWrapper}>
            <div className={styles.searchBar}>
              <div className={styles.field}>
                <label>Job title</label>
                <input type="text" placeholder="Search by Job Title" />
              </div>

              <div className={styles.divider} />

              <div className={styles.field}>
                <label>Location</label>
                <input type="text" placeholder="Search Location" />
              </div>

              <button className={styles.searchBtn} aria-label="Search">
                <img
                  className={styles.searchImg}
                  src={searchImg}
                  alt="search icon"
                />
              </button>
            </div>

            <p className={styles.note}>Most openings are based in the US.</p>
          </div>
        </div>

        {/* Right */}
        <div className={styles.right}>
          <img src={jobImg} alt="CV score preview" />
        </div>
      </div>
    </section>
  );
}
