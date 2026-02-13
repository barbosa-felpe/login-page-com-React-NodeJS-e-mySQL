import styles from "./SubmitLogin.module.css";

function SubmitLogin({ loading }) {
  return (
    <button
      type="submit"
      disabled={loading} // Desabilita o botão enquanto carrega
      className={styles.submit_button_login}
    >
      {loading ? "Entrando..." : "Entrar"}
    </button>
  );
}

export default SubmitLogin;
