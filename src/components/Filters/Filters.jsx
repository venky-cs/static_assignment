import styles from "./Filters.module.css";

export default function Filters() {
  return (
    <aside className={styles.filters}>
      <div className={styles.header}>
        <h3>Filter to match your needs</h3>
        <button className={styles.clear}>clear all</button>
      </div>

      <FilterSection
        title="Date Posted"
        options={["All", "Last 24 hours", "Last week", "Last month"]}
        active="All"
      />

      <FilterSection
        title="Job preference"
        options={["Full time", "Part time", "Freelance"]}
        active="Full time"
      />

      <FilterSection
        title="Employment Model"
        options={["On-site", "Remote", "Hybrid"]}
        active="On-site"
      />

      {/* Keywords */}
      <CollapsibleSection title="Keywords">
        <input className={styles.input} placeholder="Enter keywords" disabled />

        <div className={styles.chips}>
          <Chip label="Chemical" />
          <Chip label="Artificial Intelligence" />
        </div>
      </CollapsibleSection>

      <CollapsibleSection title="Companies">
        <input className={styles.input} placeholder="Enter keywords" disabled />

        <div className={styles.chips}>
          <Chip label="Google" />
          <Chip label="Microsoft" />
        </div>
      </CollapsibleSection>

      <button className={styles.refine}>Refine search</button>
    </aside>
  );
}

function FilterSection({ title, options, active }) {
  return (
    <div className={styles.section}>
      <p className={styles.sectionTitle}>{title}</p>

      <div className={styles.pills}>
        {options.map((opt) => (
          <span
            key={opt}
            className={`${styles.pill} ${opt === active ? styles.active : ""}`}
          >
            {opt}
          </span>
        ))}
      </div>
    </div>
  );
}

function CollapsibleSection({ title, children }) {
  return (
    <div className={styles.section}>
      <div className={styles.collapseHeader}>
        <p className={styles.sectionTitle}>{title}</p>
        <span className={styles.chevron}>⌃</span>
      </div>
      {children}
    </div>
  );
}

function Chip({ label }) {
  return (
    <span className={styles.chip}>
      {label} <span className={styles.close}>×</span>
    </span>
  );
}
