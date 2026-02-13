
import OrangeText from "../components/OrangeText";
import LoginText from "../components/LoginText.jsx";

import styles from './ContainerLaranja.module.css';
import DireitoRes from "../components/DireitosRes";



function ContainerLaranja(){
    return (
        <div className={styles.orange_container}>
            

            <OrangeText />

            <LoginText />

            <DireitoRes />
        </div>
    )
}

export default ContainerLaranja;