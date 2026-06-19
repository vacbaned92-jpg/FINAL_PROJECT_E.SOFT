import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import BranchesPage from './pages/BranchesPage';
import ServicesPage from './pages/ServicesPage';

function App() {
  return (
    <BrowserRouter>
      <nav className="bg-white shadow-sm p-4 flex gap-6">
        <Link to="/" className="text-blue-600 hover:text-blue-800 font-medium">Филиалы</Link>
        <Link to="/services" className="text-blue-600 hover:text-blue-800 font-medium">Услуги</Link>
      </nav>
      <Routes>
        <Route path="/" element={<BranchesPage />} />
        <Route path="/services" element={<ServicesPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;