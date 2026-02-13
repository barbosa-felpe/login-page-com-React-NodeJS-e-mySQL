import styles from './LembreDeMim.module.css'

function LembreDeMim() {
    return (
        <div className={styles.remember_me}>
            <input type="checkbox" />

            <p>Lembre de <span>Mim!</span></p>
        </div>
    )
}

export default LembreDeMim