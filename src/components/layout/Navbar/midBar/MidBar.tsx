import styles from "./MidBar.module.css";
import logoBranco from "../../../../assets/images/logoBranco.png";
import { FaUser, FaHeart, FaShoppingCart } from "react-icons/fa";

function MidBar() {
  return (
    <div className={styles.middleBar}>
      <div className={styles.middleBarContent}>
        <div className={styles.logo}>
          <img src={logoBranco} alt="Logo" className={styles.logoIMG} />
        </div>

        <div className={styles.search}>
          <input type="text" placeholder="Buscar produtos" />
        </div>

        <div className={styles.actions}>
          <FaUser size={22} color="white" />
          <FaHeart size={22} color="white" />
          <FaShoppingCart size={22} color="white" />
        </div>
      </div>
    </div>
  );
}

export default MidBar;
