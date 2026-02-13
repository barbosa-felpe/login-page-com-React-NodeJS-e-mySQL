import styles from "./LoginForm.module.css";
import { Link, useNavigate } from "react-router-dom";

import Input from "../components/Input.jsx";
import LembreDeMim from "../components/LembreDeMim.jsx";
import Notification from "../components/Notification.jsx";
import SubmitLogin from "../components/SubmitLogin.jsx";
import { useState } from "react";

function LoginForm() {

  const navigate = useNavigate()

  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [notification, setNotification] = useState(null)

  function handleSubmit(e){

    e.preventDefault()

    fetch('http://localhost:3000/login', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ email, senha})
  })
  .then(res => res.json())
  .then(data => {
    if(data.success) {
      console.log('Login Realizado', data)

      navigate('/home')
    } else{
      console.log('Erro: ', data.error)
      setNotification({
        type: 'error',
        message: data.error
      })
    }
  })
  }

  

  return (
    <div className={styles.login_form}>
      {notification && (
        <Notification 
          message={notification.message}
          type={notification.type}
          onClose={() => setNotification(null)}
        />
      )}

      <h1>Login</h1>

      <form onSubmit={handleSubmit}>
        <div className={styles.input_login}>
          <Input
            type="email"
            placeholder="E-mail:"
            name="email"
            autoComplete="email"
            onChange={(e) => setEmail(e.target.value)}
          />

          <Input
            type="password"
            placeholder="Senha:"
            name="senha"
            onChange={(e) => setSenha(e.target.value)}
          />
        </div>

        <div className={styles.auth_options_container}>
          <Link to="/dashboard" className={styles.forgot_password}>
            <p>
              Esqueci minha <span>senha.</span>
            </p>
          </Link>

          <LembreDeMim />
        </div>

        <SubmitLogin />
      </form>
    </div>
  );
}

export default LoginForm;