import ContainerLaranja from "../layout/ContainerLaranja";
import LoginForm from "../layout/LoginForm";

import styles from './Login.module.css'

function Login(){

    

    return (
        <div className={styles.login_page}>
        <ContainerLaranja />

        <LoginForm/>
        </ div>
    )
}

export default Login;