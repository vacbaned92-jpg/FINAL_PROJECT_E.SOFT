import { useEffect, useState } from 'react';
import axios from 'axios';

interface Branch {
  id: number;
  name: string;
  address: string;
  lat: number;
  lng: number;
  phone: string;
}

export default function BranchesPage() {
  const [branches, setBranches] = useState<Branch[]>([]);
  const [form, setForm] = useState({ name: '', address: '', lat: 0, lng: 0, phone: '' });

  const fetchBranches = async () => {
    const res = await axios.get('http://localhost:3001/api/branches');
    setBranches(res.data);
  };

  useEffect(() => {
    fetchBranches();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await axios.post('http://localhost:3001/api/branches', form);
    setForm({ name: '', address: '', lat: 0, lng: 0, phone: '' });
    fetchBranches();
  };

  const handleDelete = async (id: number) => {
    await axios.delete(`http://localhost:3001/api/branches/${id}`);
    fetchBranches();
  };

  return (
    <div>
      <h1>Филиалы клиники</h1>

      <form onSubmit={handleSubmit}>
        <input placeholder="Название" value={form.name} onChange={e => setForm({...form, name: e.target.value})} />
        <input placeholder="Адрес" value={form.address} onChange={e => setForm({...form, address: e.target.value})} />
        <input placeholder="Телефон" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} />
        <input type="number" step="any" placeholder="Широта" value={form.lat} onChange={e => setForm({...form, lat: +e.target.value})} />
        <input type="number" step="any" placeholder="Долгота" value={form.lng} onChange={e => setForm({...form, lng: +e.target.value})} />
        <button type="submit">Добавить филиал</button>
      </form>

      <ul>
        {branches.map(b => (
          <li key={b.id}>
            {b.name} — {b.address} (тел: {b.phone})
            <button onClick={() => handleDelete(b.id)}>Удалить</button>
          </li>
        ))}
      </ul>
    </div>
  );
}