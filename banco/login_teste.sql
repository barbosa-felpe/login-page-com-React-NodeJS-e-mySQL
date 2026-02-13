CREATE DATABASE login_teste;
USE login_teste;

CREATE TABLE users (
	id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    email VARCHAR(120) UNIQUE NOT NULL,
    senha VARCHAR(255) NOT NULL
);

INSERT INTO users (nome, email, senha)
VALUES ('Felipe', 'felipe@email.com', '123456');

select * from users;