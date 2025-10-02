import Link from "next/link";
import styles from "./Header.module.css";
import { IoSearch } from "react-icons/io5";

export default function Header( ) {
    return (
        <header className={styles.header}>  
            {/* Logo */}
            <div className={styles.logo}>
                <Link href="/"> 
                <span className={styles.logo1}>O</span>
                <span className={styles.logo1}>L</span>
                <span className={styles.logo1}>X</span>
                </Link>
            </div>

            {/* Barra de Pesquisa */}
            <div className={styles.searchBar}>
                <input type="text" placeholder='buscar"Apartamento"' />
                <div className="styles.location">
                    <button className={styles.searchBtn}>
                        <IoSearch size={20}/>
                    </button>
                </div>
            </div>

            {/* Menu */}

            <nav className={styles.navbar}>
                <ul>
                    <li>
                        <Link href="/signin" className={styles.loginBtn}>Entrar</Link>
                    </li>
                    <li>
                        <Link href="/" className={styles.anunciarBtn}>Anunciar gratis</Link>
                    </li>
                </ul>
            </nav>
        </header>
    )
}