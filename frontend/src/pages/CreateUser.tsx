import { useState } from 'react';
import { api } from '../services/api';

export function CreateUser() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [document, setDocument] = useState('');
  const [password, setPassword] = useState('');
  const [type, setType] = useState('COMMON');

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    try {
      await api.post('/users', {
        name,
        email,
        password,
        document,
        type,
      });

      alert('Usuário criado com sucesso!');
    } catch (err: any) {
      alert(err.response?.data?.message || 'Erro ao criar usuário');
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-6 rounded shadow w-96"
    >
      <h2 className="text-xl font-bold mb-4">Criar Usuário</h2>

      <input className="input" placeholder="Nome" onChange={e => setName(e.target.value)} />
      <input className="input" placeholder="Email" onChange={e => setEmail(e.target.value)} />
      <input className="input" placeholder="Documento" onChange={e => setDocument(e.target.value)} />
      <input className="input" type="password" placeholder="Senha" onChange={e => setPassword(e.target.value)} />

      <select className="input" onChange={e => setType(e.target.value)}>
        <option value="COMMON">Usuário Comum</option>
        <option value="MERCHANT">Lojista</option>
      </select>

      <button className="btn">Criar</button>
    </form>
  );
}
