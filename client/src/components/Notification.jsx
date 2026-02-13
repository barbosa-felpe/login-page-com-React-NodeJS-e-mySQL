import { useEffect } from 'react'
import styles from './Notification.module.css'

function Notification({ message, type, onClose }){

    useEffect(() => {
        const timer = setTimeout(() => {
            onClose()
        }, 5000)

        return () => clearTimeout(timer)
    }, onClose)
    return(
            <div className={`${styles.notification} ${styles[type]}`}>
                <p>{message}</p>
            </div>
    )
}

export default Notification