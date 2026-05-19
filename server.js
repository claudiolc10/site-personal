const path = require('path');
const express = require('express');
const Database = require('better-sqlite3');

const app = express();
const PORT = process.env.PORT ? Number(process.env.PORT) : 3000;

// Body parser
app.use(express.json({ limit: '256kb' }));

// Serve files from project root (index.html, agendamento.html, styles/, scripts/)
app.use(express.static(path.join(__dirname)));

// --- DB ---
const dbPath = path.join(__dirname, 'agendamentos.sqlite');
const db = new Database(dbPath);

db.exec(`
  CREATE TABLE IF NOT EXISTS agendamentos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nome TEXT NOT NULL,
    whatsapp TEXT NOT NULL,
    idade INTEGER,
    objetivo TEXT NOT NULL,
    experiencia TEXT NOT NULL,
    turno TEXT NOT NULL,
    dia TEXT NOT NULL,
    horario TEXT NOT NULL,
    observacoes TEXT,
    createdAt TEXT NOT NULL
  );
`);

const insertStmt = db.prepare(`
  INSERT INTO agendamentos (
    nome, whatsapp, idade,
    objetivo, experiencia, turno,
    dia, horario, observacoes,
    createdAt
  ) VALUES (
    @nome, @whatsapp, @idade,
    @objetivo, @experiencia, @turno,
    @dia, @horario, @observacoes,
    @createdAt
  );
`);

const listStmt = db.prepare(`
  SELECT
    id, nome, whatsapp, idade,
    objetivo, experiencia, turno,
    dia, horario, observacoes,
    createdAt
  FROM agendamentos
  ORDER BY datetime(createdAt) DESC, id DESC;
`);

// --- API ---
app.post('/api/agendamentos', (req, res) => {
  try {
    const {
      nome,
      whatsapp,
      idade,
      objetivo,
      experiencia,
      turno,
      dia,
      horario,
      observacoes
    } = req.body || {};

    // Validação mínima
    if (!nome || !String(nome).trim()) return res.status(400).json({ error: 'nome é obrigatório' });
    if (!whatsapp || !String(whatsapp).trim()) return res.status(400).json({ error: 'whatsapp é obrigatório' });
    if (!objetivo || !String(objetivo).trim()) return res.status(400).json({ error: 'objetivo é obrigatório' });
    if (!experiencia || !String(experiencia).trim()) return res.status(400).json({ error: 'experiencia é obrigatório' });
    if (!turno || !String(turno).trim()) return res.status(400).json({ error: 'turno é obrigatório' });
    if (!dia || !String(dia).trim()) return res.status(400).json({ error: 'dia é obrigatório' });
    if (!horario || !String(horario).trim()) return res.status(400).json({ error: 'horario é obrigatório' });

    const payload = {
      nome: String(nome).trim(),
      whatsapp: String(whatsapp).trim(),
      idade: idade === undefined || idade === null || String(idade).trim() === '' ? null : Number(idade),
      objetivo: String(objetivo).trim(),
      experiencia: String(experiencia).trim(),
      turno: String(turno).trim(),
      dia: String(dia).trim(),
      horario: String(horario).trim(),
      observacoes: observacoes ? String(observacoes).trim() : null,
      createdAt: new Date().toISOString()
    };

    const result = insertStmt.run(payload);

    return res.status(201).json({ ok: true, id: result.lastInsertRowid });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Falha ao salvar agendamento' });
  }
});

app.get('/api/agendamentos', (req, res) => {
  try {
    const rows = listStmt.all();
    return res.json({ ok: true, agendamentos: rows });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Falha ao listar agendamentos' });
  }
});

app.listen(PORT, () => {
  console.log(`RF Training backend rodando em http://localhost:${PORT}`);
});

