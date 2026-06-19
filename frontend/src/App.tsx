import { BrowserRouter, Routes, Route } from 'react-router-dom';
import BranchesPage from './pages/BranchesPage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<BranchesPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;