import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Search, Filter, FileText, Eye, CheckCircle, XCircle, Clock } from 'lucide-react';
import { useData } from '../../context/DataContext';
import styles from './Quotations.module.css';

export default function Quotations() {
  const { quotations, rfqs, vendors } = useData();
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const statusOptions = ['all', 'submitted', 'under_review', 'accepted', 'rejected'];

  const filteredQuotations = useMemo(() => {
    return quotations.filter(q => {
      const rfq = rfqs.find(r => r.id === q.rfqId);
      const vendor = vendors.find(v => v.id === q.vendorId);
      const matchesSearch = rfq?.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        vendor?.name.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesStatus = statusFilter === 'all' || q.status === statusFilter;
      return matchesSearch && matchesStatus;
    }).sort((a, b) => new Date(b.submittedAt) - new Date(a.submittedAt));
  }, [quotations, rfqs, vendors, searchQuery, statusFilter]);

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  };

  const getStatusIcon = (status) => {
    const icons = { submitted: Clock, under_review: Clock, accepted: CheckCircle, rejected: XCircle };
    return icons[status] || FileText;
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div className={styles.headerContent}>
          <h1>Quotations</h1>
          <p>View and manage vendor quotations for your RFQs</p>
        </div>
      </div>

      <div className={styles.toolbar}>
        <div className={styles.searchBox}>
          <Search size={18} />
          <input type="text" placeholder="Search quotations..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
        </div>
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className={styles.select}>
          {statusOptions.map(status => (
            <option key={status} value={status}>
              {status === 'all' ? 'All Status' : status.replace('_', ' ')}
            </option>
          ))}
        </select>
      </div>

      <div className={styles.tableWrapper}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>RFQ</th>
              <th>Vendor</th>
              <th>Amount</th>
              <th>Delivery Date</th>
              <th>Status</th>
              <th>Submitted</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredQuotations.length === 0 ? (
              <tr>
                <td colSpan={7} className={styles.emptyState}>
                  <FileText size={40} />
                  <p>No quotations found</p>
                </td>
              </tr>
            ) : (
              filteredQuotations.map((q, index) => {
                const rfq = rfqs.find(r => r.id === q.rfqId);
                const vendor = vendors.find(v => v.id === q.vendorId);
                const StatusIcon = getStatusIcon(q.status);
                return (
                  <tr key={q.id} style={{ animationDelay: `${index * 50}ms` }}>
                    <td><Link to={`/rfqs/${q.rfqId}`} className={styles.rfqLink}>{rfq?.title}</Link></td>
                    <td>
                      <div className={styles.vendorCell}>
                        <div className={styles.vendorAvatar}>{vendor?.name.split(' ').map(n => n[0]).join('').slice(0, 2)}</div>
                        <span>{vendor?.name}</span>
                      </div>
                    </td>
                    <td className={styles.amount}>{formatCurrency(q.totalAmount)}</td>
                    <td>{formatDate(q.deliveryDate)}</td>
                    <td>
                      <span className={`${styles.statusBadge} ${styles[q.status]}`}>
                        <StatusIcon size={14} />
                        {q.status.replace('_', ' ')}
                      </span>
                    </td>
                    <td className={styles.date}>{formatDate(q.submittedAt)}</td>
                    <td>
                      <Link to={`/rfqs/${q.rfqId}/compare`} className={styles.viewBtn}>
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