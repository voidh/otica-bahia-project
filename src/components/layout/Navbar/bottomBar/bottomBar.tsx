import { useState } from "react";
import styles from "./bottomBar.module.css";
import { IoGlassesOutline } from "react-icons/io5";
import { BsSunglasses } from "react-icons/bs";
import { MdOutlineLens } from "react-icons/md";
import { FaBullseye } from "react-icons/fa";

function BottomBar() {
  const [activeMenu, setActiveMenu] = useState<string | null>(null);

  return (
    <nav className={styles.menu} onMouseLeave={() => setActiveMenu(null)}>
      <ul className={styles.menuList}>
        <li
          className={styles.menuItem}
          onMouseEnter={() => setActiveMenu("armacoes")}
        >
          <IoGlassesOutline size={24} />
          Armações
        </li>

        <li
          className={styles.menuItem}
          onMouseEnter={() => setActiveMenu("sol")}
        >
          <BsSunglasses />
          Óculos de Sol
        </li>

        <li
          className={styles.menuItem}
          onMouseEnter={() => setActiveMenu("lentes")}
        >
          <MdOutlineLens />
          Lentes
        </li>

        <li
          className={styles.menuItem}
          onMouseEnter={() => setActiveMenu("contato")}
        >
          <FaBullseye />
          Lentes de Contato
        </li>
      </ul>

      {/* 🔽 Mega Menu */}

      {activeMenu === "armacoes" && (
        <div className={styles.megaMenu}>
          <div className={styles.megaMenuContent}>
            <div className={styles.column}>
              <h4>Marcas</h4>
              <a href="#">Ray-Ban</a>
              <a href="#">Oakley</a>
              <a href="#">Prada</a>
            </div>

            <div className={styles.column}>
              <h4>Categorias</h4>
              <a href="#">Masculino</a>
              <a href="#">Feminino</a>
              <a href="#">Unissex</a>
            </div>

            <div className={styles.column}>
              <h4>Formato</h4>
              <a href="#">Redondo</a>
              <a href="#">Quadrado</a>
              <a href="#">Oval</a>
            </div>

            <div className={styles.column}>
              <h4>Formato</h4>
              <a href="#">Redondo</a>
              <a href="#">Quadrado</a>
              <a href="#">Oval</a>
            </div>

            <div className={styles.column}>
              <h4>Formato</h4>
              <a href="#">Redondo</a>
              <a href="#">Quadrado</a>
              <a href="#">Oval</a>
            </div>

            <div className={styles.column}>
              <h4>Formato</h4>
              <a href="#">Redondo</a>
              <a href="#">Quadrado</a>
              <a href="#">Oval</a>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}

export default BottomBar;
