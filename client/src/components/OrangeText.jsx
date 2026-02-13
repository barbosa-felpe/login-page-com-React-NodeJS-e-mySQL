import styles from './OrangeText.module.css';



function OrangeText(){
    return (
        <h2 className={styles.orange_text}>
            Organize seus <span className={styles.span_sec}>contatos.</span><br />
            Conquiste seus <span className={styles.span_sec}>clientes.</span><br />
            Comece <span className={styles.span_destaque}>Agora.</span>
    
        </h2>
    )
}

export default OrangeText