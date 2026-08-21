const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const DATA_FILE = path.join(__dirname, 'kingdom-data.json');

app.use(cors());
app.use(express.json({ limit: '2mb' }));

// 读取王国数据
app.get('/api/kingdom', (req, res) => {
  try {
    if (fs.existsSync(DATA_FILE)) {
      const raw = fs.readFileSync(DATA_FILE, 'utf8');
      const data = JSON.parse(raw);
      res.json(data);
    } else {
      res.json({ message: '还没有数据' });
    }
  } catch (e) {
    res.status(500).json({ error: '读取失败' });
  }
});

// 保存王国数据
app.post('/api/kingdom', (req, res) => {
  try {
    const data = req.body;
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2), 'utf8');
    res.json({ ok: true });
  } catch (e) {
    res.status(500).json({ error: '保存失败' });
  }
});

app.get('/', (req, res) => {
  res.send('心灵驻地后端运行中');
});

app.listen(PORT, () => {
  console.log('Kingdom backend listening on port ' + PORT);
});
