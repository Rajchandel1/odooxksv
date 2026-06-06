import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Search, Plus, ShoppingCart, Eye, Send, Check, Package } from 'lucide-react';
import { useData } from '../../context/DataContext';
import styles from './PurchaseOrders.module.css';

export default function PurchaseOrders() {
  const { purchaseOrders, vendors, invoices } = useData();
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const statusOptions = ['all', 'created', 'sent', 'acknowledged', 'fulfilled'];

  const filteredPOs = useMemo(() => {
    return purchaseOrders.filter(po => {
      const vendor = vendors.find(v => v.id === po.vendorId);
      const matchesSearch = po.poNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
        vendor?.name.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesStatus = statusFilter === 'all' || po.status === statusFilter;
      return matchesSearch && matchesStatus;
    }).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }, [purchaseOrders, vendors, searchQuery, statusFilter]);

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
  };

  const getStatusIcon = (status) => {
    const icons = { created: ShoppingCart, sent: Send, acknowledged: Check, fulfilled: Package };
    return icons[status] || ShoppingCart;
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div className={styles.headerContent}>
          <h1>Purchase Orders</h1>
          <p>Manage and track purchase orders</p>
        </div>
      </div>

      <div className={styles.toolbar}>
        <div className={styles.searchBox}>
          <Search size={18} />
          <input type="text" placeholder="Search by PO number or vendor..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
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
              <th>PO Number</th>
              <th>Vendor</th>
              <th>Amount</th>
              <th>Created</th>
              <th>Invoice</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredPOs.length === 0 ? (
              <tr>
                <td colSpan={7} className={styles.emptyState}>
                  <ShoppingCart size={40} />
                  <p>No purchase orders found</p>
                </td>
              </tr>
            ) : (
              filteredPOs.map((po, index) => {
                const vendor = vendors.find(v => v.id === po.vendorId);
                const invoice = invoices.find(i => i.poId === po.id);
                const StatusIcon = getStatusIcon(po.status);
                return (
                  <tr key={po.id} style={{ animationDelay: `${index * 50}ms` }}>
                    <td className={styles.poNumber}>{po.poNumber}</td>
                    <td>
                      <div className={styles.vendorCell}>
                        <div className={styles.vendorAvatar}>{vendor?.name.split(' ').map(n => n[0]).join('').slice(0, 2)}</div>
                        <span>{vendor?.name}</span>
                      </div>
                    </td>
                    <td className={styles.amount}>{formatCurrency(po.totalAmount)}</td>
                    <td className={styles.date}>{formatDate(po.createdAt)}</td>
                    <td>
                      {invoice ? (
                        <Link to={`/invoices/${invoice.id}`} className={styles.invoiceLink}>{invoice.invoiceNumber}</Link>
                      ) : (
                        <span className={styles.noInvoice}>No invoice</span>
                      )}
                    </td>
                    <td>
                      <span className={`${styles.statusBadge} ${styles[po.status]}`}>
                        <StatusIcon size={14} />
                        {po.status}
                      </span>
                    </td>
                    <td>
                      <Link to={`/purchase-orders/${po.id}`} className={styles.viewBtn}>
                        <Eye size={16} />
                        View
                      </Link>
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