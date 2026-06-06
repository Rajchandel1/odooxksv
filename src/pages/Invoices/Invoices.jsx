import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Search, Receipt, Eye, Send, Download, Printer } from 'lucide-react';
import { useData } from '../../context/DataContext';
import styles from './Invoices.module.css';

export default function Invoices() {
  const { invoices, vendors, purchaseOrders } = useData();
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const statusOptions = ['all', 'draft', 'sent', 'paid'];

  const filteredInvoices = useMemo(() => {
    return invoices.filter(inv => {
      const vendor = vendors.find(v => v.id === inv.vendorId);
      const matchesSearch = inv.invoiceNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
        vendor?.name.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesStatus = statusFilter === 'all' || inv.status === statusFilter;
      return matchesSearch && matchesStatus;
    }).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }, [invoices, vendors, searchQuery, statusFilter]);

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
  };

  const getDaysUntilDue = (dueDate) => {
    const today = new Date();
    const due = new Date(dueDate);
    const diff = Math.ceil((due - today) / (1000 * 60 * 60 * 24));
    return diff;
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div className={styles.headerContent}>
          <h1>Invoices</h1>
          <p>Manage invoices and track payments</p>
        </div>
      </div>

      <div className={styles.toolbar}>
        <div className={styles.searchBox}>
          <Search size={18} />
          <input type="text" placeholder="Search by invoice number or vendor..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
        </div>
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className={styles.select}>
          {statusOptions.map(status => (
            <option key={status} value={status}>{status === 'all' ? 'All Status' : status.charAt(0).toUpperCase() + status.slice(1)}</option>
          ))}
        </select>
      </div>

      <div className={styles.tableWrapper}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Invoice #</th>
              <th>Vendor</th>
              <th>Amount</th>
              <th>Created</th>
              <th>Due Date</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredInvoices.length === 0 ? (
              <tr>
                <td colSpan={7} className={styles.emptyState}>
                  <Receipt size={40} />
                  <p>No invoices found</p>
                </td>
              </tr>
            ) : (
              filteredInvoices.map((inv, index) => {
                const vendor = vendors.find(v => v.id === inv.vendorId);
                const po = purchaseOrders.find(p => p.id === inv.poId);
                const daysUntil = getDaysUntilDue(inv.dueDate);
                return (
                  <tr key={inv.id} style={{ animationDelay: `${index * 50}ms` }}>
                    <td className={styles.invoiceNumber}>{inv.invoiceNumber}</td>
                    <td>
                      <div className={styles.vendorCell}>
                        <div className={styles.vendorAvatar}>{vendor?.name.split(' ').map(n => n[0]).join('').slice(0, 2)}</div>
                        <span>{vendor?.name}</span>
                      </div>
                    </td>
                    <td className={styles.amount}>{formatCurrency(inv.totalAmount)}</td>
                    <td className={styles.date}>{formatDate(inv.createdAt)}</td>
                    <td>
                      <span className={`${styles.dueDate} ${daysUntil < 0 ? styles.overdue : daysUntil <= 7 ? styles.warning : ''}`}>
                        {formatDate(inv.dueDate)}
                        {inv.status !== 'paid' && <span className={styles.daysLeft}>{daysUntil > 0 ? `${daysUntil}d left` : 'Overdue'}</span>}
                      </span>
                    </td>
                    <td>
                      <span className={`${styles.statusBadge} ${styles[inv.status]}`}>{inv.status}</span>
                    </td>
                    <td>
                      <div className={styles.actions}>
                        <Link to={`/invoices/${inv.id}`} className={styles.viewBtn}><Eye size={16} /></Link>
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}