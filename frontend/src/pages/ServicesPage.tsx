import { useEffect, useState } from 'react';
import axios from 'axios';

interface Service {
  id: number;
  name: string;
  description: string | null;
  price: number;
  durationMinutes: number;
}

const emptyForm = { name: '', description: '', price: 0, durationMinutes: 30 };

export default function ServicesPage() {
  const [services, setServices] = useState<Service[]>([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState<number | null>(null);

  const fetchServices = async () => {
    const res = await axios.get('http://localhost:3001/api/services');
    setServices(res.data);
  };

  useEffect(() => {
    fetchServices();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (editingId) {
      await axios.put(`http://localhost:3001/api/services/${editingId}`, form);
    } else {
      await axios.post('http://localhost:3001/api/services', form);
    }
    setForm(emptyForm);
    setEditingId(null);
    fetchServices();
  };

  const handleEdit = (service: Service) => {
    setForm({
      name: service.name,
      description: service.description || '',
      price: service.price,
      durationMinutes: service.durationMinutes,
    });
    setEditingId(service.id);
  };

  const handleCancel = () => {
    setForm(emptyForm);
    setEditingId(null);
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Удалить услугу?')) return;
    await axios.delete(`http://localhost:3001/api/services/${id}`);
    fetchServices();
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">Услуги клиники</h1>

      {/* Форма */}
      <form onSubmit={handleSubmit} className="bg-white shadow-md rounded-lg p-6 mb-8 grid grid-cols-1 md:grid-cols-2 gap-4">
        <input
          className="border rounded px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Название услуги"
          value={form.name}
          onChange={e => setForm({ ...form, name: e.target.value })}
          required
        />
        <input
          className="border rounded px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Описание"
          value={form.description}
          onChange={e => setForm({ ...form, description: e.target.value })}
        />
        <input
          className="border rounded px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
          type="number"
          placeholder="Цена (₽)"
          value={form.price}
          onChange={e => setForm({ ...form, price: +e.target.value })}
          required
        />
        <input
          className="border rounded px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
          type="number"
          placeholder="Длительность (мин)"
          value={form.durationMinutes}
          onChange={e => setForm({ ...form, durationMinutes: +e.target.value })}
          required
        />
        <div className="flex gap-2 items-end">
          <button
            type="submit"
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
          >
            {editingId ? 'Сохранить' : 'Добавить услугу'}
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
        {services.map(s => (
          <li key={s.id} className="flex justify-between items-center bg-white border rounded-lg px-4 py-3 shadow-sm">
            <div>
              <span className="font-semibold">{s.name}</span>
              <span className="text-gray-500 ml-2">{s.description}</span>
              <span className="text-green-600 ml-2 font-medium">{s.price} ₽</span>
              <span className="text-gray-400 ml-2">{s.durationMinutes} мин</span>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => handleEdit(s)}
                className="text-blue-600 hover:text-blue-800 text-sm"
              >
                Редактировать
              </button>
              <button
                onClick={() => handleDelete(s.id)}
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