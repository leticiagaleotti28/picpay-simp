import { useState } from 'react';
import { api } from '../services/api';

export function Transfer() {
  const [senderId, setSenderId] = useState('');
  const [receiverId, setReceiverId] = useState('');
  const [amount, setAmount] = useState('');

  async function handleTransfer(e: React.FormEvent) {
    e.preventDefault();

    try {
      await api.post('/transfer', {
        senderId,
        receiverId,
        amount: Number(amount),
      });

      alert('Transferência realizada com sucesso!');
      setAmount('');
    } catch (err: any) {
      alert(err.response?.data?.message || 'Erro ao realizar transferência');
    }
  }

  return (
    <form
      onSubmit={handleTransfer}
      className="bg-white p-6 rounded shadow w-96"
    >
      <h2 className="text-xl font-bold mb-4">Transferência</h2>

      <input
        className="input"
        placeholder="ID do pagador"
        value={senderId}
        onChange={e => setSenderId(e.target.value)}
      />

      <input
        className="input"
        placeholder="ID do recebedor"
        value={receiverId}
        onChange={e => setReceiverId(e.target.value)}
      />

      <input
        className="input"
        type="number"
        placeholder="Valor"
        value={amount}
        onChange={e => setAmount(e.target.value)}
      />

      <button className="btn">Transferir</button>
    </form>
  );
}
