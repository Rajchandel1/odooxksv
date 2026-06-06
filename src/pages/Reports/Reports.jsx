import React, { useMemo } from 'react';
import { BarChart3, TrendingUp, Users, FileText, DollarSign, Calendar, Download } from 'lucide-react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';
import { useData } from '../../context/DataContext';
import styles from './Reports.module.css';

const COLORS = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#06B6D4'];

export default function Reports() {
  const { vendors, rfqs, quotations, purchaseOrders, invoices } = useData();

  const stats = useMemo(() => {
    const totalVendors = vendors.length;
    const activeVendors = vendors.filter(v => v.status === 'active').length;
    const totalRFQs = rfqs.length;
    const totalOrders = purchaseOrders.length;
    const totalSpend = purchaseOrders.reduce((sum, po) => sum + po.totalAmount, 0);
    const avgOrderValue = totalOrders > 0 ? totalSpend / totalOrders : 0;
    const paidInvoices = invoices.filter(i => i.status === 'paid').length;
    const pendingAmount = invoices.filter(i => i.status !== 'paid').reduce((sum, i) => sum + i.totalAmount, 0);

    return { totalVendors, activeVendors, totalRFQs, totalOrders, totalSpend, avgOrderValue, paidInvoices, pendingAmount };
  }, [vendors, rfqs, purchaseOrders, invoices]);

  const monthlyData = useMemo(() => {
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
    return months.map((month, i) => ({
      month,
      spend: Math.floor(Math.random() * 500000) + 200000 + i * 80000,
      orders: Math.floor(Math.random() * 25) + 8 + i * 2,
      rfqs: Math.floor(Math.random() * 10) + 3 + i,
    }));
  }, []);

  const categoryData = useMemo(() => {
    const categories = {};
    rfqs.forEach(rfq => {
      categories[rfq.category] = (categories[rfq.category] || 0) + 1;
    });
    return Object.entries(categories).map(([name, value]) => ({ name, value }));
  }, [rfqs]);

  const vendorPerformance = useMemo(() => {
    return vendors.slice(0, 5).map(vendor => {
      const pos = purchaseOrders.filter(po => po.vendorId === vendor.id);
      const totalValue = pos.reduce((sum, po) => sum + po.totalAmount, 0);
      return {
        name: vendor.name,
        orders: pos.length,
        value: totalValue,
        rating: vendor.rating,
      };
    });
  }, [vendors, purchaseOrders]);

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount);
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div className={styles.headerContent}>
          <h1>Reports & Analytics</h1>
          <p>Insights and trends from your procurement data</p>
        </div>
        <button className={styles.exportBtn}><Download size={18} />Export Report</button>
      </div>

      <div className={styles.statsGrid}>
        <div className={styles.statCard}>
          <div className={styles.statIcon} style={{ background: 'rgba(59, 130, 246, 0.1)', color: 'var(--color-secondary)' }}>
            <DollarSign size={24} />
          </div>
          <div className={styles.statContent}>
            <span className={styles.statValue}>{formatCurrency(stats.totalSpend)}</span>
            <span className={styles.statLabel}>Total Spend</span>
          </div>
        </div>
        <div className={styles.statCard}>
          <div className={styles.statIcon} style={{ background: 'rgba(16, 185, 129, 0.1)', color: 'var(--color-success)' }}>
            <ShoppingCart size={24} />
          </div>
          <div className={styles.statContent}>
            <span className={styles.statValue}>{stats.totalOrders}</span>
            <span className={styles.statLabel}>Total Orders</span>
          </div>
        </div>
        <div className={styles.statCard}>
          <div className={styles.statIcon} style={{ background: 'rgba(245, 158, 11, 0.1)', color: 'var(--color-accent)' }}>
            <TrendingUp size={24} />
          </div>
          <div className={styles.statContent}>
            <span className={styles.statValue}>{formatCurrency(stats.avgOrderValue)}</span>
            <span className={styles.statLabel}>Avg Order Value</span>
          </div>
        </div>
        <div className={styles.statCard}>
          <div className={styles.statIcon} style={{ background: 'rgba(139, 92, 246, 0.1)', color: '#8B5CF6' }}>
            <Users size={24} />
          </div>
          <div className={styles.statContent}>
            <span className={styles.statValue}>{stats.activeVendors}</span>
            <span className={styles.statLabel}>Active Vendors</span>
          </div>
        </div>
      </div>

      <div className={styles.chartsGrid}>
        <div className={styles.chartCard} style={{ gridColumn: 'span 2' }}>
          <h3>Monthly Procurement Trend</h3>
          <div className={styles.chartContainer}>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="month" stroke="#64748B" fontSize={12} />
                <YAxis stroke="#64748B" fontSize={12} tickFormatter={(v) => `₹${(v/100000).toFixed(0)}L`} />
                <Tooltip contentStyle={{ borderRadius: 8, border: '1px solid #E2E8F0', fontSize: 13 }} formatter={(value) => [`₹${value.toLocaleString()}`, 'Spend']} />
                <Legend />
                <Line type="monotone" dataKey="spend" stroke="#3B82F6" strokeWidth={2} name="Spend" dot={{ fill: '#3B82F6', strokeWidth: 2, r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className={styles.chartCard}>
          <h3>RFQs by Category</h3>
          <div className={styles.chartContainer}>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie data={categoryData.length > 0 ? categoryData : [{ name: 'No Data', value: 1 }]} cx="50%" cy="50%" outerRadius={100} dataKey="value" label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}>
                  {(categoryData.length > 0 ? categoryData : [{ name: 'No Data', value: 1 }]).map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className={styles.chartCard} style={{ gridColumn: 'span 2' }}>
          <h3>Vendor Performance</h3>
          <div className={styles.chartContainer}>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={vendorPerformance} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis type="number" stroke="#64748B" fontSize={12} tickFormatter={(v) => `₹${(v/100000).toFixed(0)}L`} />
                <YAxis type="category" dataKey="name" stroke="#64748B" fontSize={12} width={120} />
                <Tooltip contentStyle={{ borderRadius: 8, border: '1px solid #E2E8F0', fontSize: 13 }} formatter={(value) => [`₹${value.toLocaleString()}`, 'Total Value']} />
                <Bar dataKey="value" fill="#3B82F6" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className={styles.summarySection}>
        <div className={styles.summaryCard}>
          <h3>Invoice Summary</h3>
          <div className={styles.summaryStats}>
            <div className={styles.summaryItem}><span>Paid Invoices</span><span className={styles.success}>{stats.paidInvoices}</span></div>
            <div className={styles.summaryItem}><span>Pending Amount</span><span className={styles.warning}>{formatCurrency(stats.pendingAmount)}</span></div>
          </div>
        </div>
        <div className={styles.summaryCard}>
          <h3>RFQ Summary</h3>
          <div className={styles.summaryStats}>
            <div className={styles.summaryItem}><span>Total RFQs</span><span>{stats.totalRFQs}</span></div>
            <div className={styles.summaryItem}><span>Open RFQs</span><span className={styles.info}>{rfqs.filter(r => r.status === 'open').length}</span></div>
          </div>
        </div>
      </div>
    </div>
  );
}