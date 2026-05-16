import axios from 'axios';

export const api = axios.create({
  baseURL: '/api'
});

export async function login(email: string, password: string) {
  const res = await api.post('/auth/login', { email, password });
  return res.data;
}

export async function analyzeContract(file: File, contractType: string) {
  const fd = new FormData();
  fd.append('document', file);
  fd.append('contractType', contractType);
  const res = await api.post('/contracts/analyze', fd, { headers: { 'Content-Type': 'multipart/form-data' } });
  return res.data;
}

export async function getDashboard() {
  const res = await api.get('/dashboard');
  return res.data;
}
