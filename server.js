const express = require('express');
const { Pool } = require('pg');
const app = express();

app.use(express.json());
app.use(express.static('.')); // 현재 폴더의 HTML 파일을 보여줌

// DB 연결 정보 (아까 docker-compose에 적은 것과 똑같이!)
const pool = new Pool({
  user: 'user123',
  host: 'db',
  database: 'habitdb',
  password: 'password123',
  port: 5432,
});

// 습관 저장 API
app.post('/api/habits', async (req, res) => {
  const { text } = req.body;
  try {
    await pool.query('INSERT INTO habits (content) VALUES ($1)', [text]);
    res.status(200).send('저장 완료');
  } catch (err) {
    res.status(500).send(err.message);
  }
});

app.listen(3000, () => console.log('서버가 3000번 포트에서 시작됨!'));