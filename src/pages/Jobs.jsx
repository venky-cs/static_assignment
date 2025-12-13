import Header from "../components/Header/Header";
import JobSearch from "../components/SearchBar/JobSearch";
import styles from "./Jobs.module.css";
import JobList from "../components/JobList/JobList";
import Filters from "../components/Filters/Filters";
import Footer from "../components/Footer/Footer";

function Jobs() {
  return (
    <>
      <Header />
      <JobSearch />

      <main className={styles.main}>
        <div className={styles.content}>
          <JobList />
          <Filters />
        </div>
      </main>

      <Footer />
    </>
  );
}

export default Jobs;
