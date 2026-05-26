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
// server.js 중간의 pool 설정 바로 아래에 추가하세요
const initDB = async (retries = 5) => {
  while (retries) {
    try {
      await pool.query(`
        CREATE TABLE IF NOT EXISTS habits (
          id SERIAL PRIMARY KEY,
          content TEXT NOT NULL,
          created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        );
      `);
      console.log("✅ DB 테이블 준비 완료!");
      break; // 성공하면 반복 멈춤
    } catch (err) {
      console.log(`⏳ DB 연결 대기 중... (냉장고 켜지는 중) 남은 시도: ${retries - 1}`);
      retries -= 1;
      // 2초 기다렸다가 다시 시도
      await new Promise(res => setTimeout(res, 2000));
      
      if (retries === 0) {
        console.error("❌ 테이블 생성 최종 실패:", err);
      }
    }
  }
};
initDB(); // 서버 시작 시 실행
initDB(); // 서버 시작 시 실행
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