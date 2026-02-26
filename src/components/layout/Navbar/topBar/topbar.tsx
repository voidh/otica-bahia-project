import styles from "./TopBar.module.css";

function TopBar() {
  return (
    <div className={styles.topBar}>
      <div className={styles.topBarContent}>
        <span>Ruffo Galvão 189 - Centro, Itabuna - BA</span>
        <span>(73) 9 8888-8888</span>
      </div>
    </div>
  );
}

export default TopBar;
