import type { ReactNode } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { useStore } from './store';
import { canView, type Module } from './lib/perm';
import Layout from './components/Layout';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Inventory from './pages/Inventory';
import Styles from './pages/Styles';
import Cutting from './pages/Cutting';
import StagePage from './pages/StagePage';
import Delivery from './pages/Delivery';
import Costing from './pages/Costing';
import Employees from './pages/Employees';
import AttendancePage from './pages/Attendance';
import LeavePage from './pages/Leave';
import Payroll from './pages/Payroll';
import Reports from './pages/Reports';
import UsersPage from './pages/Users';
import Activity from './pages/Activity';
import Suppliers from './pages/Suppliers';
import OutWork from './pages/OutWork';
import SettingsPage from './pages/Settings';

function Guard({ m, children }: { m: Module; children: ReactNode }) {
  const s = useStore();
  const user = s.users.find((u) => u.id === s.userId);
  if (!user || !canView(user.role, m)) return <Navigate to="/" replace />;
  return <>{children}</>;
}

export default function App() {
  const s = useStore();
  const user = s.users.find((u) => u.id === s.userId);
  if (!user) return <Login />;
  const g = (m: Module, el: ReactNode) => <Guard m={m}>{el}</Guard>;
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Dashboard />} />
        <Route path="/fabric" element={g('fabric', <Inventory key="f" kind="fabric" />)} />
        <Route path="/accessories" element={g('accessories', <Inventory key="a" kind="accessory" />)} />
        <Route path="/styles" element={g('styles', <Styles />)} />
        <Route path="/cutting" element={g('cutting', <Cutting />)} />
        <Route path="/line" element={g('line', <StagePage key="l" stage="line" />)} />
        <Route path="/finishing" element={g('finishing', <StagePage key="fi" stage="finishing" />)} />
        <Route path="/packing" element={g('packing', <StagePage key="p" stage="packing" />)} />
        <Route path="/store" element={g('store', <StagePage key="s" stage="store" />)} />
        <Route path="/delivery" element={g('delivery', <Delivery />)} />
        <Route path="/costing" element={g('costing', <Costing />)} />
        <Route path="/employees" element={g('employees', <Employees />)} />
        <Route path="/attendance" element={g('attendance', <AttendancePage />)} />
        <Route path="/leave" element={g('leave', <LeavePage />)} />
        <Route path="/payroll" element={g('payroll', <Payroll />)} />
        <Route path="/reports" element={g('reports', <Reports />)} />
        <Route path="/suppliers" element={g('suppliers', <Suppliers />)} />
        <Route path="/outwork" element={g('outwork', <OutWork />)} />
        <Route path="/activity" element={g('activity', <Activity />)} />
        <Route path="/users" element={g('users', <UsersPage />)} />
        <Route path="/settings" element={g('settings', <SettingsPage />)} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}
