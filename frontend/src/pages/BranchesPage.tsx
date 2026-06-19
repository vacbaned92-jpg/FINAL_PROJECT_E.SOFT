import { useEffect, useState } from 'react';
import axios from 'axios';
import MapPicker from '../components/MapPicker';

interface Branch {
  id: number;
  name: string;
  address: string;
  lat: number;
  lng: number;
  phone: string;
}

const emptyForm = { name: '', address: '', lat: 0, lng: 0, phone: '' };

export default function BranchesPage() {
  const [branches, setBranches] = useState<Branch[]>([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [selectedCoords, setSelectedCoords] = useState<[number, number] | null>(null);

  const fetchBranches = async () => {
    const res = await axios.get('http://localhost:3001/api/branches');
    setBranches(res.data);
  };

  useEffect(() => {
    fetchBranches();
  }, []);

  const handleMapClick = (coords: [number, number]) => {
    setForm({ ...form, lat: coords[0], lng: coords[1] });
    setSelectedCoords(coords);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (editingId) {
      await axios.put(`http://localhost:3001/api/branches/${editingId}`, form);
    } else {
      await axios.post('http://localhost:3001/api/branches', form);
    }
    setForm(emptyForm);
    setEditingId(null);
    setSelectedCoords(null);
    fetchBranches();
  };

  const handleEdit = (branch: Branch) => {
    setForm({
      name: branch.name,
      address: branch.address,
      lat: branch.lat,
      lng: branch.lng,
      phone: branch.phone,
    });
    setEditingId(branch.id);
    setSelectedCoords([branch.lat, branch.lng]);
  };

  const handleCancel = () => {
    setForm(emptyForm);
    setEditingId(null);
    setSelectedCoords(null);
  };

  const handleDelete = async (id: number) => {
    await axios.delete(`http://localhost:3001/api/branches/${id}`);
    fetchBranches();
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">Филиалы клиники</h1>

      {/* Карта */}
      <div className="mb-8 rounded-lg overflow-hidden shadow-md">
        <MapPicker
          branches={branches}
          onMapClick={handleMapClick}
          selectedCoords={selectedCoords}
        />
      </div>
      
      <form onSubmit={handleSubmit} className="bg-white shadow-md rounded-lg p-6 mb-8 grid grid-cols-1 md:grid-cols-2 gap-4">
        <input
          className="border rounded px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Название"
          value={form.name}
          onChange={e => setForm({ ...form, name: e.target.value })}
          required
        />
        <input
          className="border rounded px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Адрес"
          value={form.address}
          onChange={e => setForm({ ...form, address: e.target.value })}
          required
        />
        <input
          className="border rounded px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Телефон"
          value={form.phone}
          onChange={e => setForm({ ...form, phone: e.target.value })}
          required
        />
        <input
          className="border rounded px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
          type="number"
          step="any"
          placeholder="Широта (lat)"
          value={form.lat}
          onChange={e => setForm({ ...form, lat: +e.target.value })}
          required
        />
        <input
          className="border rounded px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
          type="number"
          step="any"
          placeholder="Долгота (lng)"
          value={form.lng}
          onChange={e => setForm({ ...form, lng: +e.target.value })}
          required
        />
        <div className="flex gap-2 items-end">
          <button
            type="submit"
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
          >
            {editingId ? 'Сохранить' : 'Добавить филиал'}
          </button>
          {editingId && (
            <button
              type="button"
              onClick={handleCancel}
              className="bg-gray-300 text-gray-700 px-4 py-2 rounded hover:bg-gray-400 transition"
            >
              Отмена
            </button>
          )}
        </div>
      </form>

      {/* Список */}
      <ul className="space-y-3">
        {branches.map(b => (
          <li key={b.id} className="flex justify-between items-center bg-white border rounded-lg px-4 py-3 shadow-sm">
            <div>
              <span className="font-semibold">{b.name}</span>
              <span className="text-gray-500 ml-2">{b.address}</span>
              <span className="text-gray-400 ml-2">{b.phone}</span>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => handleEdit(b)}
                className="text-blue-600 hover:text-blue-800 text-sm"
              >
                Редактировать
              </button>
              <button
                onClick={() => handleDelete(b.id)}
                className="text-red-600 hover:text-red-800 text-sm"
              >
                Удалить
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}