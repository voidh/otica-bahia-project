import styles from "./navbar.module.css";
import TopBar from "./topBar/topbar.tsx";
import MidBar from "./midBar/MidBar.tsx";
import BottomBar from "./bottomBar/bottomBar.tsx";

function Navbar() {
  return (
    <header className={styles.navbar}>
      <TopBar />
      <MidBar />
      <BottomBar />
      <div className={styles.navbarContainer}></div>
    </header>
  );
}

export default Navbar;
