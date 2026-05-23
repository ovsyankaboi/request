'use strict';

const express = require('express');

const app = express();

const LOGIN = 'daniil1';

// /login — выдаёт логин простым текстом.
app.get('/login', (req, res) => {
  res.type('text/plain').send(LOGIN);
});

// /id/:N — GET к https://nd.kodaktor.ru/users/{N}, возвращаем поле login.
// Заголовок Content-Type в запросе НЕ отправляем (нативный fetch на GET без тела его не ставит).
app.get('/id/:n', async (req, res) => {
  try {
    const upstream = await fetch(`https://nd.kodaktor.ru/users/${req.params.n}`);
    const data = await upstream.json();
    res.type('text/plain').send(String(data.login));
  } catch (err) {
    res.status(500).type('text/plain').send(err.message);
  }
});

app.get('/', (req, res) => {
  res.type('text/plain').send('OK. Routes: GET /login, GET /id/:N');
});

const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`Listening on port ${port}`);
});
