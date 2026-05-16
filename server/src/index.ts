import express from 'express';
import cors from 'cors';
import multer from 'multer';
import http from 'http';
import { Server } from 'socket.io';
import { v4 as uuid } from 'uuid';

const app = express();
const server = http.createServer(app);
const io = new Server(server, { cors: { origin: '*' } });
const upload = multer({ dest: 'uploads/' });

app.use(cors());
app.use(express.json());

const users = [
  { email: 'admin@lawlens.ai', password: 'password123', name: 'Avery Stone', role: 'Admin' },
  { email: 'analyst@lawlens.ai', password: 'password123', name: 'Maya Rahman', role: 'Legal Analyst' },
  { email: 'compliance@lawlens.ai', password: 'password123', name: 'Daniel Chen', role: 'Compliance Officer' }
];

function riskLevel(score: number) {
  if (score >= 85) return 'Critical';
  if (score >= 65) return 'High';
  if (score >= 35) return 'Medium';
  return 'Low';
}

function analyzeDemo(fileName: string, contractType: string) {
  const base = contractType === 'NDA' ? 28 : contractType === 'Software License' ? 68 : contractType === 'Service Agreement' ? 57 : 44;
  const riskScore = Math.min(96, Math.max(12, base + Math.floor(Math.random() * 28) - 10));
  const level = riskLevel(riskScore);
  const clauses = [
    { name: 'Confidentiality', status: 'Found', confidence: 96, note: 'Clause appears complete with standard protection language.' },
    { name: 'Termination', status: riskScore > 60 ? 'Needs Review' : 'Found', confidence: 82, note: 'Termination window and cure period should be checked.' },
    { name: 'Limitation of Liability', status: riskScore > 50 ? 'Needs Review' : 'Found', confidence: 74, note: 'Liability cap may require business approval.' },
    { name: 'Governing Law', status: riskScore > 80 ? 'Missing' : 'Found', confidence: riskScore > 80 ? 41 : 91, note: 'Jurisdiction language should be explicit.' },
    { name: 'IP Ownership', status: contractType === 'Software License' ? 'Needs Review' : 'Found', confidence: 69, note: 'Ownership and license scope should be validated.' }
  ];
  const obligations = [
    { party: 'Client', obligation: 'Payment within 30 days after invoice receipt', due: '30 days', priority: 'Medium' },
    { party: 'Vendor', obligation: 'Maintain confidentiality of shared business data', due: 'Ongoing', priority: 'High' },
    { party: 'Both Parties', obligation: 'Provide written notice before termination', due: '15 days', priority: 'Medium' }
  ];
  return {
    id: uuid(),
    fileName,
    contractType,
    riskScore,
    riskLevel: level,
    summary: `The ${contractType} was reviewed using the demo legal AI engine. The document shows ${level.toLowerCase()} risk with attention needed around liability, termination, governing law, and obligation clarity. This output is simulated for portfolio demonstration.`,
    clauses,
    obligations
  };
}

app.get('/api/health', (_, res) => res.json({ ok: true, service: 'LawLens AI API' }));

app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;
  const found = users.find(u => u.email === email && u.password === password);
  if (!found) return res.status(401).json({ message: 'Invalid credentials' });
  const { password: _, ...safe } = found;
  res.json({ user: { ...safe, token: `demo-token-${Date.now()}` } });
});

app.get('/api/dashboard', (_, res) => {
  res.json({
    contractsReviewed: 1248,
    highRisk: 37,
    complianceScore: 92,
    reviewersOnline: 8
  });
});

app.post('/api/contracts/analyze', upload.single('document'), (req, res) => {
  const fileName = req.file?.originalname || 'demo-contract.pdf';
  const contractType = req.body.contractType || 'Service Agreement';
  const result = analyzeDemo(fileName, contractType);
  io.emit('legal-alert', { message: `${result.riskLevel} risk review completed for ${fileName}` });
  res.json({ result });
});

app.get('/api/reports', (_, res) => {
  res.json([
    { id: 1, title: 'NDA Review — Vendor Alpha', risk: 'Low', score: 22 },
    { id: 2, title: 'Service Agreement — CloudOps', risk: 'High', score: 78 },
    { id: 3, title: 'Employment Contract — APAC', risk: 'Medium', score: 46 }
  ]);
});

io.on('connection', socket => {
  console.log('Legal dashboard connected:', socket.id);
});

setInterval(() => {
  const alerts = [
    'New contract review queued by compliance team',
    'Missing governing law clause detected in demo report',
    'High liability exposure flagged for manual review',
    'Obligation deadline reminder generated'
  ];
  io.emit('legal-alert', { message: alerts[Math.floor(Math.random() * alerts.length)] });
}, 12000);

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`⚖️ LawLens AI API running at http://localhost:${PORT}`);
});
