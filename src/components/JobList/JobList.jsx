import JobCard from "./JobCard";
import styles from "./JobList.module.css";

export default function JobList() {
  return (
    <section>
      <p className={styles.resultText}>
        Showing results <strong>(921)</strong> for Product Designer at
        Manchester
      </p>

      <div className={styles.list}>
        {Array.from({ length: 4 }).map((_, i) => (
          <JobCard key={i} />
        ))}
      </div>

      <div className={styles.pagination}>
        <span>&lt;</span>
        <span className={styles.active}>1</span>
        <span>2</span>
        <span>3</span>
        <span>4</span>
        <span>5</span>
        <span>&gt;</span>
      </div>
    </section>
  );
}
