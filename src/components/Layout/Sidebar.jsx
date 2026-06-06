import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, Users, FileText, ClipboardList, 
  CheckSquare, ShoppingCart, Receipt, Activity, BarChart3, 
  ChevronLeft, ChevronRight, LogOut, Building2
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import styles from './Sidebar.module.css';

const navItems = [
  { path: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { path: '/vendors', icon: Users, label: 'Vendors' },
  { path: '/rfqs', icon: FileText, label: 'RFQs' },
  { path: '/quotations', icon: ClipboardList, label: 'Quotations' },
  { path: '/approvals', icon: CheckSquare, label: 'Approvals', roles: ['admin', 'manager'] },
  { path: '/purchase-orders', icon: ShoppingCart, label: 'Purchase Orders' },
  { path: '/invoices', icon: Receipt, label: 'Invoices' },
  { path: '/activity', icon: Activity, label: 'Activity Logs' },
  { path: '/reports', icon: BarChart3, label: 'Reports' },
];

export default function Sidebar({ collapsed, onToggle }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const filteredNavItems = navItems.filter(item => {
    if (!item.roles) return true;
    return item.roles.includes(user?.role);
  });

  const getInitials = (name) => {
    return name?.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2) || 'U';
  };

  return (
    <aside className={`${styles.sidebar} ${collapsed ? styles.collapsed : ''}`}>
      <div className={styles.header}>
        <div className={styles.logo}>
          <div className={styles.logoIcon}>
            <Building2 size={24} />
          </div>
          {!collapsed && <span className={styles.logoText}>VendorBridge</span>}
        </div>
        <button className={styles.toggleBtn} onClick={onToggle}>
          {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
        </button>
      </div>

      <nav className={styles.nav}>
        {filteredNavItems.map((item, index) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => `${styles.navItem} ${isActive ? styles.active : ''}`}
            style={{ animationDelay: `${index * 50}ms` }}
          >
            <item.icon size={20} />
            {!collapsed && <span>{item.label}</span>}
          </NavLink>
        ))}
      </nav>

      <div className={styles.footer}>
        <div className={styles.user}>
          <div className={styles.avatar}>
            {getInitials(user?.name)}
          </div>
          {!collapsed && (
            <div className={styles.userInfo}>
              <span className={styles.userName}>{user?.name}</span>
              <span className={styles.userRole}>{user?.role?.replace('_', ' ')}</span>
            </div>
          )}
        </div>
        <button className={styles.logoutBtn} onClick={handleLogout} title="Logout">
          <LogOut size={18} />
        </button>
      </div>
    </aside>
  );
}