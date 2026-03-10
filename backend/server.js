const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// ─────────────────────────────────────────────
// Rota 1: Valor da Pensão → Percentual
// Body: { valorPensao: number, salario: number }
// ─────────────────────────────────────────────
app.post('/api/calcular/valor-para-percentual', (req, res) => {
  const { valorPensao, salario } = req.body;

  if (valorPensao === undefined || salario === undefined) {
    return res.status(400).json({ erro: 'Informe valorPensao e salario.' });
  }
  if (salario <= 0) {
    return res.status(400).json({ erro: 'Salário deve ser maior que zero.' });
  }

  const percentual = (valorPensao / salario) * 100;
  return res.json({ percentual: parseFloat(percentual.toFixed(4)) });
});

// ─────────────────────────────────────────────
// Rota 2: Percentual → Valor da Pensão
// Body: { percentual: number, salario: number }
// ─────────────────────────────────────────────
app.post('/api/calcular/percentual-para-valor', (req, res) => {
  const { percentual, salario } = req.body;

  if (percentual === undefined || salario === undefined) {
    return res.status(400).json({ erro: 'Informe percentual e salario.' });
  }
  if (salario <= 0) {
    return res.status(400).json({ erro: 'Salário deve ser maior que zero.' });
  }

  const valorPensao = (percentual / 100) * salario;
  return res.json({ valorPensao: parseFloat(valorPensao.toFixed(2)) });
});

// ─────────────────────────────────────────────
// Rota 3: Valor da Pensão → Valor da Causa
// Body: { valorPensao: number }
// ─────────────────────────────────────────────
app.post('/api/calcular/valor-causa', (req, res) => {
  const { valorPensao } = req.body;

  if (valorPensao === undefined) {
    return res.status(400).json({ erro: 'Informe o valorPensao.' });
  }

  const valorCausa = valorPensao * 12;
  return res.json({ valorCausa: parseFloat(valorCausa.toFixed(2)) });
});

// ─────────────────────────────────────────────
// Health check
// ─────────────────────────────────────────────
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Calculadora de Pensão - Backend ativo' });
});

app.listen(PORT, () => {
  console.log(`✅ Servidor rodando em http://localhost:${PORT}`);
});
