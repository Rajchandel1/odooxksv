import React, { useState } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { Menu, Search, Bell, Plus, ChevronRight } from 'lucide-react';
import { useData } from '../../context/DataContext';
import styles from './TopBar.module.css';

const routeTitles = {
  '/dashboard': 'Dashboard',
  '/vendors': 'Vendor Management',
  '/rfqs': 'Request for Quotation',
  '/quotations': 'Quotations',
  '/approvals': 'Approvals',
  '/purchase-orders': 'Purchase Orders',
  '/invoices': 'Invoices',
  '/activity': 'Activity Logs',
  '/reports': 'Reports & Analytics',
};

export default function TopBar({ onMenuClick }) {
  const location = useLocation();
  const navigate = useNavigate();
  const { notifications } = useData();
  const [searchQuery, setSearchQuery] = useState('');
  const [showNotifications, setShowNotifications] = useState(false);

  const unreadCount = notifications.filter(n => !n.read).length;

  const getBreadcrumbs = () => {
    const paths = location.pathname.split('/').filter(Boolean);
    const breadcrumbs = [{ label: 'Home', path: '/dashboard' }];
    let currentPath = '';
    
    paths.forEach((path, index) => {
      currentPath += `/${path}`;
      const title = routeTitles[currentPath] || path;
      breadcrumbs.push({ label: title, path: currentPath });
    });
    
    return breadcrumbs;
  };

  const breadcrumbs = getBreadcrumbs();
  const currentTitle = routeTitles[location.pathname] || 'VendorBridge';

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/vendors?search=${encodeURIComponent(searchQuery)}`);
    }
  };

  const getQuickActionPath = () => {
    if (location.pathname.includes('rfqs')) return '/rfqs/create';
    if (location.pathname.includes('vendors')) return '/vendors?action=create';
    return '/rfqs/create';
  };

  return (
    <header className={styles.topBar}>
      <div className={styles.left}>
        <button className={styles.menuBtn} onClick={onMenuClick}>
          <Menu size={20} />
        </button>
        
        <nav className={styles.breadcrumbs}>
          {breadcrumbs.map((crumb, index) => (
            <React.Fragment key={crumb.path}>
              {index > 0 && <ChevronRight size={14} className={styles.separator} />}
              {index === breadcrumbs.length - 1 ? (
                <span className={styles.currentPage}>{crumb.label}</span>
              ) : (
                <Link to={crumb.path} className={styles.breadcrumbLink}>{crumb.label}</Link>
              )}
            </React.Fragment>
          ))}
        </nav>
      </div>

      <div className={styles.center}>
        <form className={styles.searchForm} onSubmit={handleSearch}>
          <Search size={18} className={styles.searchIcon} />
          <input
            type="text"
            placeholder="Search vendors, RFQs, POs..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className={styles.searchInput}
          />
        </form>
      </div>

      <div className={styles.right}>
        <Link to={getQuickActionPath()} className={styles.quickAction}>
          <Plus size={18} />
          <span>New</span>
        </Link>

        <div className={styles.notificationWrapper}>
          <button 
            className={styles.iconBtn}
            onClick={() => setShowNotifications(!showNotifications)}
          >
            <Bell size={20} />
            {unreadCount > 0 && (
              <span className={styles.badge}>{unreadCount}</span>
            )}
          </button>

          {showNotifications && (
            <div className={styles.notificationDropdown}>
              <div className={styles.notificationHeader}>
                <h4>Notifications</h4>
                {unreadCount > 0 && <span className={styles.unreadCount}>{unreadCount} new</span>}
              </div>
              <div className={styles.notificationList}>
                {notifications.length === 0 ? (
                  <div className={styles.emptyNotifications}>
                    <Bell size={32} />
                    <p>No notifications</p>
                  </div>
                ) : (
                  notifications.slice(0, 5).map(notification => (
                    <Link 
                      key={notification.id} 
                      to={notification.link}
                      className={`${styles.notificationItem} ${notification.read ? '' : styles.unread}`}
                      onClick={() => setShowNotifications(false)}
                    >
                      <div className={styles.notificationDot} />
                      <div className={styles.notificationContent}>
                        <span className={styles.notificationTitle}>{notification.title}</span>
                        <span className={styles.notificationMessage}>{notification.message}</span>
                        <span className={styles.notificationTime}>
                          {formatTimeAgo(notification.timestamp)}
                        </span>
                      </div>
                    </Link>
                  ))
                )}
              </div>
              {notifications.length > 0 && (
                <Link to="/activity" className={styles.viewAll} onClick={() => setShowNotifications(false)}>
                  View all notifications
                </Link>
              )}
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

function formatTimeAgo(dateString) {
  const date = new Date(dateString);
  const now = new Date();
  const diff = now - date;
  const minutes = Math.floor(diff / 60000);
  const hours = Math.floor(diff / 3600000);
  const days = Math.floor(diff / 86400000);

  if (minutes < 60) return `${minutes}m ago`;
  if (hours < 24) return `${hours}h ago`;
  return `${days}d ago`;
}