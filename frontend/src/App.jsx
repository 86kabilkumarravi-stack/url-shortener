import { Navigate, Route, Routes } from 'react-router-dom';
import { AppLayout } from '@/layouts/AppLayout.jsx';
import { AuthLayout } from '@/layouts/AuthLayout.jsx';
import { CreateUrl } from '@/pages/CreateUrl.jsx';
import { Dashboard } from '@/pages/Dashboard.jsx';
import { EditUrl } from '@/pages/EditUrl.jsx';
import { Login } from '@/pages/Login.jsx';
import { Profile } from '@/pages/Profile.jsx';
import { Register } from '@/pages/Register.jsx';
import { UrlAnalytics } from '@/pages/UrlAnalytics.jsx';

const App = () => (
  <Routes>
    <Route element={<AuthLayout />}>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
    </Route>
    <Route element={<AppLayout />}>
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/urls/new" element={<CreateUrl />} />
      <Route path="/urls/:id/edit" element={<EditUrl />} />
      <Route path="/urls/:id/analytics" element={<UrlAnalytics />} />
      <Route path="/profile" element={<Profile />} />
    </Route>
    <Route path="*" element={<Navigate to="/dashboard" replace />} />
  </Routes>
);

export default App;
