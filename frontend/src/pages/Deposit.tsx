import { useState } from 'react';
import { api } from '../services/api';

export function Deposit() {
  const [userId, setUserId] = useState('');
  const [amount, setAmount] = useState('');

  async function handleDeposit(e: React.FormEvent) {
    e.preventDefault();

    try {
      await api.post('/deposit', {
        userId,
        amount: Number(amount),
      });

      alert('Depósito realizado com sucesso!');
      setAmount('');
    } catch (err: any) {
      alert(err.response?.data?.message || 'Erro ao realizar depósito');
    }
  }

  return (
    <form
      onSubmit={handleDeposit}
      className="bg-white p-6 rounded shadow w-96"
    >
      <h2 className="text-xl font-bold mb-4">Depósito</h2>

      <input
        className="input"
        placeholder="ID do usuário"
        value={userId}
        onChange={e => setUserId(e.target.value)}
      />

      <input
        className="input"
        type="number"
        placeholder="Valor do depósito"
        value={amount}
        onChange={e => setAmount(e.target.value)}
      />

      <button className="btn">Depositar</button>
    </form>
  );
}
