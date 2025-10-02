import styles from './signin.module.css';
import { FcGoogle } from "react-icons/fc";
import { FaFacebookF } from "react-icons/fa6";

export default function signin() {
    return (
        <div className={styles.container}>
            <div className={styles.card}>
                <h2>Entre na sua conta e negocie com segurança!</h2>
                <p>Acesse e aproveite uma experiência segura dentro da OLX</p>

                <div className={styles.socialLogin}>
                    <button className={styles.google}>
                        <FcGoogle size={24}/>
                    </button>
                    <button className={styles.facebook}>
                        <FaFacebookF size={24}/>
                    </button>
                </div>

                <div className={styles.divider}>
                    <span>Ou conect com</span>
                </div>

                <label htmlFor='email'>E-mail</label>
                <input type=" email" id='email' placeholder=' Digite seu e-mail' />

                <button className={styles.loginBtn}>Entrar</button>
                <p className={styles.register}>
                    Não tem uma conta? <a href="#">Cadastre-se</a>
                </p>
            </div>

            <p className={styles.terms}>
                Ao continuar, você concorda com nossos <a href="#">Termos de uso</a> e a  
                <a href="#"> Política de Privacidade</a> da OLX e seus parceitos, e em receber comunicações da OLX
            </p>
        </div>
    )
}