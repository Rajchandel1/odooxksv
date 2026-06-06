import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Search, Filter, Calendar, Users, FileText, ChevronDown, ArrowRight } from 'lucide-react';
import { useData } from '../../context/DataContext';
import styles from './RFQs.module.css';

const statusFilters = ['all', 'draft', 'open', 'closed', 'awarded'];

export default function RFQs() {
  const { rfqs, vendors } = useData();
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('All');

  const categories = useMemo(() => {
    const cats = new Set(rfqs.map(r => r.category));
    return ['All', ...Array.from(cats)];
  }, [rfqs]);

  const filteredRFQs = useMemo(() => {
    return rfqs.filter(rfq => {
      const matchesSearch = rfq.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        rfq.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesStatus = statusFilter === 'all' || rfq.status === statusFilter;
      const matchesCategory = categoryFilter === 'All' || rfq.category === categoryFilter;
      return matchesSearch && matchesStatus && matchesCategory;
    }).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }, [rfqs, searchQuery, statusFilter, categoryFilter]);

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  };

  const getStatusClass = (status) => {
    return styles[`status${status.charAt(0).toUpperCase() + status.slice(1)}`];
  };

  const getAssignedVendorNames = (vendorIds) => {
    return vendorIds.map(id => {
      const vendor = vendors.find(v => v.id === id);
      return vendor?.name || 'Unknown';
    }).slice(0, 2).join(', ') + (vendorIds.length > 2 ? ` +${vendorIds.length - 2}` : '');
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div className={styles.headerContent}>
          <h1>Request for Quotation</h1>
          <p>Create and manage procurement requests for vendor quotations</p>
        </div>
        <Link to="/rfqs/create" className={styles.addBtn}>
          <Plus size={18} />
          Create RFQ
        </Link>
      </div>

      <div className={styles.toolbar}>
        <div className={styles.searchBox}>
          <Search size={18} />
          <input
            type="text"
            placeholder="Search RFQs..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <div className={styles.filters}>
          <select 
            value={statusFilter} 
            onChange={(e) => setStatusFilter(e.target.value)}
            className={styles.select}
          >
            {statusFilters.map(status => (
              <option key={status} value={status}>
                {status === 'all' ? 'All Status' : status.charAt(0).toUpperCase() + status.slice(1)}
              </option>
            ))}
          </select>
          <select 
            value={categoryFilter} 
            onChange={(e) => setCategoryFilter(e.target.value)}
            className={styles.select}
          >
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>
      </div>

      <div className={styles.rfqGrid}>
        {filteredRFQs.length === 0 ? (
          <div className={styles.emptyState}>
            <FileText size={48} />
            <h3>No RFQs found</h3>
            <p>Create your first RFQ to start receiving quotations from vendors.</p>
            <Link to="/rfqs/create" className={styles.createBtn}>
              Create RFQ
            </Link>
          </div>
        ) : (
          filteredRFQs.map((rfq, index) => (
            <div 
              key={rfq.id} 
              className={styles.rfqCard}
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <div className={styles.rfqHeader}>
                <span className={`${styles.statusBadge} ${getStatusClass(rfq.status)}`}>
                  {rfq.status}
                </span>
                <span className={styles.categoryBadge}>{rfq.category}</span>
              </div>
              
              <h3 className={styles.rfqTitle}>
                <Link to={`/rfqs/${rfq.id}`}>{rfq.title}</Link>
              </h3>
              
              <p className={styles.rfqDescription}>{rfq.description}</p>
              
              <div className={styles.rfqMeta}>
                <div className={styles.metaItem}>
                  <Calendar size={14} />
                  <span>Deadline: {formatDate(rfq.deadline)}</span>
                </div>
                <div className={styles.metaItem}>
                  <FileText size={14} />
                  <span>{rfq.items.length} items</span>
                </div>
                <div className={styles.metaItem}>
                  <Users size={14} />
                  <span>{getAssignedVendorNames(rfq.assignedVendors)}</span>
                </div>
              </div>
              
              <div className={styles.rfqFooter}>
                <span className={styles.dateInfo}>
                  Created {formatDate(rfq.createdAt)}
                </span>
                <Link to={`/rfqs/${rfq.id}`} className={styles.viewBtn}>
                  View Details
                  <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}