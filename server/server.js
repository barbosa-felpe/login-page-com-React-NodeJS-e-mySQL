const express = require('express')
const cors = require('cors')
const db = require('./db')

const app = express()
const PORT = 3000

app.use(cors()) // Permite requisições do frontend
app.use(express.json()) // Permite receber JSON no body das requisições

app.get('/', (req, res) => {
  res.json({ message: 'Servidor funcionando!' });
});

app.post('/login', (req, res) => {
  const { email, senha } = req.body
  const sql = 'SELECT * FROM users WHERE email = ? AND senha = ?'

  db.query(sql, [email, senha], (err, results) => {
    if (err) {
      return res.status(500).json({error: 'Erro no Servidor!'})
    }
    if (results.length === 0) {
      return res.status(401).json({ error: 'Email ou Senha incorretos...' })
    }

    res.json({
      success: true,
      message: 'Login Realizado',
      usuario: results[0]
    })
  })
})

app.listen(PORT, () => {console.log("Server iniciou na porta 3000")})

