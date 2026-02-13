import styles from './Input.module.css'

function Input({ type, placeholder, name, value, onChange, autoComplete }) {
    return (
        <input 
        className={styles.input} 
        type={type} 
        placeholder={placeholder} 
        name={name} 
        id={name} 
        value={value} 
        onChange={onChange} 
        autoComplete={autoComplete}
        required />
    )
}

export default Input