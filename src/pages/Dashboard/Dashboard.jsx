import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { 
  TrendingUp, TrendingDown, Users, FileText, ShoppingCart, Receipt,
  Clock, CheckCircle, XCircle, AlertCircle, ArrowRight, Plus,
  DollarSign, Package, ClipboardList, Activity
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';
import { useData } from '../../context/DataContext';
import { useAuth } from '../../context/AuthContext';
import styles from './Dashboard.module.css';

const COLORS = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6'];

export default function Dashboard() {
  const { vendors, rfqs, quotations, purchaseOrders, invoices, activities } = useData();
  const { user } = useAuth();

  const metrics = useMemo(() => {
    const pendingApprovals = quotations.filter(q => q.status === 'under_review').length;
    const activeRFQs = rfqs.filter(r => r.status === 'open').length;
    const monthlySpend = purchaseOrders.reduce((sum, po) => sum + po.totalAmount, 0);
    const activeVendors = vendors.filter(v => v.status === 'active').length;
    
    const openRFQs = rfqs.filter(r => r.status === 'open').length;
    const draftRFQs = rfqs.filter(r => r.status === 'draft').length;
    const closedRFQs = rfqs.filter(r => r.status === 'closed').length;
    const awardedRFQs = rfqs.filter(r => r.status === 'awarded').length;
    
    return {
      pendingApprovals,
      activeRFQs,
      monthlySpend,
      activeVendors,
      rfqStatusData: [
        { name: 'Open', value: openRFQs },
        { name: 'Draft', value: draftRFQs },
        { name: 'Closed', value: closedRFQs },
        { name: 'Awarded', value: awardedRFQs },
      ].filter(d => d.value > 0),
    };
  }, [vendors, rfqs, quotations, purchaseOrders, invoices]);

  const monthlyTrendData = useMemo(() => {
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
    return months.map((month, index) => ({
      month,
      spend: Math.floor(Math.random() * 500000) + 200000 + index * 50000,
      orders: Math.floor(Math.random() * 30) + 10 + index * 2,
    }));
  }, []);

  const recentActivities = activities.slice(0, 6);

  const getActivityIcon = (type) => {
    const icons = {
      rfq: FileText,
      quotation: ClipboardList,
      approval: CheckCircle,
      po: ShoppingCart,
      invoice: Receipt,
    };
    const Icon = icons[type] || Activity;
    return <Icon size={16} />;
  };

  const getActivityColor = (type) => {
    const colors = {
      rfq: 'var(--color-secondary)',
      quotation: 'var(--color-accent)',
      approval: 'var(--color-success)',
      po: 'var(--color-primary)',
      invoice: '#8B5CF6',
    };
    return colors[type] || 'var(--color-text-secondary)';
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diff = now - date;
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    return `${days}d ago`;
  };

  return (
    <div className={styles.dashboard}>
      <div className={styles.header}>
        <div className={styles.greeting}>
          <h1>Welcome back, {user?.name?.split(' ')[0]}</h1>
          <p>Here's what's happening with your procurement operations today</p>
        </div>
        <div className={styles.quickActions}>
          <Link to="/rfqs/create" className={styles.primaryAction}>
            <Plus size={18} />
            Create RFQ
          </Link>
        </div>
      </div>

      <div className={styles.metricsGrid}>
        <div className={styles.metricCard}>
          <div className={styles.metricIcon} style={{ background: 'rgba(59, 130, 246, 0.1)', color: 'var(--color-secondary)' }}>
            <Clock size={24} />
          </div>
          <div className={styles.metricContent}>
            <span className={styles.metricValue}>{metrics.pendingApprovals}</span>
            <span className={styles.metricLabel}>Pending Approvals</span>
          </div>
          <div className={styles.metricTrend} data-trend="up">
            <TrendingUp size={16} />
            <span>12%</span>
          </div>
        </div>

        <div className={styles.metricCard}>
          <div className={styles.metricIcon} style={{ background: 'rgba(245, 158, 11, 0.1)', color: 'var(--color-accent)' }}>
            <FileText size={24} />
          </div>
          <div className={styles.metricContent}>
            <span className={styles.metricValue}>{metrics.activeRFQs}</span>
            <span className={styles.metricLabel}>Active RFQs</span>
          </div>
          <div className={styles.metricTrend} data-trend="down">
            <TrendingDown size={16} />
            <span>5%</span>
          </div>
        </div>

        <div className={styles.metricCard}>
          <div className={styles.metricIcon} style={{ background: 'rgba(16, 185, 129, 0.1)', color: 'var(--color-success)' }}>
            <DollarSign size={24} />
          </div>
          <div className={styles.metricContent}>
            <span className={styles.metricValue}>{formatCurrency(metrics.monthlySpend)}</span>
            <span className={styles.metricLabel}>Monthly Spend</span>
          </div>
          <div className={styles.metricTrend} data-trend="up">
            <TrendingUp size={16} />
            <span>18%</span>
          </div>
        </div>

        <div className={styles.metricCard}>
          <div className={styles.metricIcon} style={{ background: 'rgba(139, 92, 246, 0.1)', color: '#8B5CF6' }}>
            <Users size={24} />
          </div>
          <div className={styles.metricContent}>
            <span className={styles.metricValue}>{metrics.activeVendors}</span>
            <span className={styles.metricLabel}>Active Vendors</span>
          </div>
          <div className={styles.metricTrend} data-trend="up">
            <TrendingUp size={16} />
            <span>3</span>
          </div>
        </div>
      </div>

      <div className={styles.chartsSection}>
        <div className={styles.chartCard}>
          <div className={styles.chartHeader}>
            <h3>Procurement Trend</h3>
            <span className={styles.chartPeriod}>Last 6 months</span>
          </div>
          <div className={styles.chartContainer}>
            <ResponsiveContainer width="100%" height={280}>
              <LineChart data={monthlyTrendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="month" stroke="#64748B" fontSize={12} />
                <YAxis stroke="#64748B" fontSize={12} tickFormatter={(v) => `₹${(v/100000).toFixed(0)}L`} />
                <Tooltip 
                  contentStyle={{ borderRadius: 8, border: '1px solid #E2E8F0', fontSize: 13 }}
                  formatter={(value) => [`₹${value.toLocaleString()}`, 'Spend']}
                />
                <Line 
                  type="monotone" 
                  dataKey="spend" 
                  stroke="#3B82F6" 
                  strokeWidth={2}
                  dot={{ fill: '#3B82F6', strokeWidth: 2, r: 4 }}
                  activeDot={{ r: 6, fill: '#3B82F6' }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className={styles.chartCard}>
          <div className={styles.chartHeader}>
            <h3>RFQ Status Distribution</h3>
            <span className={styles.chartPeriod}>Current</span>
          </div>
          <div className={styles.chartContainer}>
            <ResponsiveContainer width="100%" height={280}>
              <PieChart>
                <Pie
                  data={metrics.rfqStatusData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={2}
                  dataKey="value"
                >
                  {metrics.rfqStatusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend 
                  verticalAlign="bottom" 
                  height={36}
                  iconType="circle"
                  iconSize={8}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className={styles.bottomSection}>
        <div className={styles.activityCard}>
          <div className={styles.cardHeader}>
            <h3>Recent Activity</h3>
            <Link to="/activity" className={styles.viewAllLink}>
              View all
              <ArrowRight size={16} />
            </Link>
          </div>
          <div className={styles.activityList}>
            {recentActivities.length === 0 ? (
              <div className={styles.emptyState}>
                <Activity size={32} />
                <p>No recent activity</p>
              </div>
            ) : (
              recentActivities.map((activity) => (
                <div key={activity.id} className={styles.activityItem}>
                  <div 
                    className={styles.activityIcon}
                    style={{ background: `${getActivityColor(activity.type)}20`, color: getActivityColor(activity.type) }}
                  >
                    {getActivityIcon(activity.type)}
                  </div>
                  <div className={styles.activityContent}>
                    <span className={styles.activityDetails}>{activity.details}</span>
                    <span className={styles.activityTime}>{formatDate(activity.timestamp)}</span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        <div className={styles.tasksCard}>
          <div className={styles.cardHeader}>
            <h3>Quick Actions</h3>
          </div>
          <div className={styles.taskList}>
            <Link to="/vendors" className={styles.taskItem}>
              <Users size={20} />
              <span>Manage Vendors</span>
              <ArrowRight size={16} />
            </Link>
            <Link to="/rfqs/create" className={styles.taskItem}>
              <FileText size={20} />
              <span>Create New RFQ</span>
              <ArrowRight size={16} />
            </Link>
            <Link to="/quotations" className={styles.taskItem}>
              <ClipboardList size={20} />
              <span>Review Quotations</span>
              <ArrowRight size={16} />
            </Link>
            <Link to="/invoices" className={styles.taskItem}>
              <Receipt size={20} />
              <span>Generate Invoices</span>
              <ArrowRight size={16} />
            </Link>
            {(user?.role === 'admin' || user?.role === 'manager') && (
              <Link to="/approvals" className={styles.taskItem}>
                <CheckCircle size={20} />
                <span>Process Approvals</span>
                <ArrowRight size={16} />
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}