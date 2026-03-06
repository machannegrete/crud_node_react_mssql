// src/routes/AppRouter.jsx
import { Routes, Route } from 'react-router-dom';
import DashboardLayout from '../components/layout/dashboardLayout';
import Products from '../pages/products';

function RoutesApp() {
  return (
    <Routes>
      <Route element={<DashboardLayout/>}>
        
        <Route path="/" element={<h1>Bienvenido al Dashboard</h1>} />
        <Route path="/productos" element={<Products />} />
        
      </Route>
    </Routes>
  );
}

export default RoutesApp;