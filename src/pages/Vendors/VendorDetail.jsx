import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Mail, Phone, MapPin, FileText, ShoppingCart, Star, Edit, Building2 } from 'lucide-react';
import { useData } from '../../context/DataContext';
import styles from './VendorDetail.module.css';

export default function VendorDetail() {
  const { id } = useParams();
  const { vendors, rfqs, quotations, purchaseOrders } = useData();
  const [activeTab, setActiveTab] = useState('profile');

  const vendor = vendors.find(v => v.id === id);

  if (!vendor) {
    return (
      <div className={styles.notFound}>
        <h2>Vendor not found</h2>
        <Link to="/vendors" className={styles.backLink}>
          <ArrowLeft size={18} />
          Back to Vendors
        </Link>
      </div>
    );
  }

  const vendorRFQs = rfqs.filter(r => r.assignedVendors.includes(vendor.id));
  const vendorQuotations = quotations.filter(q => q.vendorId === vendor.id);
  const vendorPOs = purchaseOrders.filter(po => po.vendorId === vendor.id);

  const totalOrders = vendorPOs.length;
  const totalValue = vendorPOs.reduce((sum, po) => sum + po.totalAmount, 0);

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        size={18}
        fill={i < Math.floor(rating) ? 'var(--color-accent)' : 'none'}
        stroke={i < Math.floor(rating) ? 'var(--color-accent)' : 'var(--color-border)'}
      />
    ));
  };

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

  return (
    <div className={styles.container}>
      <div className={styles.backNav}>
        <Link to="/vendors" className={styles.backLink}>
          <ArrowLeft size={18} />
          Back to Vendors
        </Link>
      </div>

      <div className={styles.header}>
        <div className={styles.vendorInfo}>
          <div className={styles.avatar}>
            {vendor.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
          </div>
          <div className={styles.headerContent}>
            <h1>{vendor.name}</h1>
            <div className={styles.meta}>
              <span className={styles.category}>{vendor.category}</span>
              <span className={`${styles.status} ${styles[vendor.status]}`}>{vendor.status}</span>
            </div>
            <div className={styles.rating}>
              {renderStars(vendor.rating)}
              <span>{vendor.rating.toFixed(1)} rating</span>
            </div>
          </div>
        </div>
        <div className={styles.headerStats}>
          <div className={styles.statCard}>
            <span className={styles.statValue}>{totalOrders}</span>
            <span className={styles.statLabel}>Total Orders</span>
          </div>
          <div className={styles.statCard}>
            <span className={styles.statValue}>{formatCurrency(totalValue)}</span>
            <span className={styles.statLabel}>Total Value</span>
          </div>
          <div className={styles.statCard}>
            <span className={styles.statValue}>{vendorQuotations.length}</span>
            <span className={styles.statLabel}>Quotations</span>
          </div>
        </div>
      </div>

      <div className={styles.tabs}>
        <button 
          className={`${styles.tab} ${activeTab === 'profile' ? styles.active : ''}`}
          onClick={() => setActiveTab('profile')}
        >
          Profile
        </button>
        <button 
          className={`${styles.tab} ${activeTab === 'history' ? styles.active : ''}`}
          onClick={() => setActiveTab('history')}
        >
          Order History
        </button>
        <button 
          className={`${styles.tab} ${activeTab === 'rfqs' ? styles.active : ''}`}
          onClick={() => setActiveTab('rfqs')}
        >
          RFQs ({vendorRFQs.length})
        </button>
      </div>

      <div className={styles.tabContent}>
        {activeTab === 'profile' && (
          <div className={styles.profileSection}>
            <div className={styles.card}>
              <h3>Contact Information</h3>
              <div className={styles.infoGrid}>
                <div className={styles.infoItem}>
                  <Mail size={18} />
                  <div>
                    <span className={styles.infoLabel}>Email</span>
                    <span className={styles.infoValue}>{vendor.email}</span>
                  </div>
                </div>
                <div className={styles.infoItem}>
                  <Phone size={18} />
                  <div>
                    <span className={styles.infoLabel}>Phone</span>
                    <span className={styles.infoValue}>{vendor.phone}</span>
                  </div>
                </div>
                <div className={styles.infoItem}>
                  <MapPin size={18} />
                  <div>
                    <span className={styles.infoLabel}>Address</span>
                    <span className={styles.infoValue}>{vendor.address}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className={styles.card}>
              <h3>Business Details</h3>
              <div className={styles.detailsGrid}>
                <div className={styles.detailItem}>
                  <span className={styles.detailLabel}>GST Number</span>
                  <span className={styles.detailValue}>{vendor.gstNumber}</span>
                </div>
                <div className={styles.detailItem}>
                  <span className={styles.detailLabel}>Category</span>
                  <span className={styles.detailValue}>{vendor.category}</span>
                </div>
                <div className={styles.detailItem}>
                  <span className={styles.detailLabel}>Status</span>
                  <span className={styles.detailValue}>{vendor.status}</span>
                </div>
                <div className={styles.detailItem}>
                  <span className={styles.detailLabel}>Registered On</span>
                  <span className={styles.detailValue}>{formatDate(vendor.createdAt)}</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'history' && (
          <div className={styles.historySection}>
            {vendorPOs.length === 0 ? (
              <div className={styles.emptyState}>
                <ShoppingCart size={40} />
                <h3>No orders yet</h3>
                <p>This vendor hasn't received any purchase orders yet.</p>
              </div>
            ) : (
              <div className={styles.ordersList}>
                {vendorPOs.map(po => (
                  <Link key={po.id} to={`/purchase-orders/${po.id}`} className={styles.orderCard}>
                    <div className={styles.orderHeader}>
                      <span className={styles.poNumber}>{po.poNumber}</span>
                      <span className={`${styles.orderStatus} ${styles[po.status]}`}>{po.status}</span>
                    </div>
                    <div className={styles.orderDetails}>
                      <span>Amount: {formatCurrency(po.totalAmount)}</span>
                      <span>Created: {formatDate(po.createdAt)}</span>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'rfqs' && (
          <div className={styles.rfqSection}>
            {vendorRFQs.length === 0 ? (
              <div className={styles.emptyState}>
                <FileText size={40} />
                <h3>No RFQs</h3>
                <p>This vendor hasn't been invited to any RFQs yet.</p>
              </div>
            ) : (
              <div className={styles.rfqList}>
                {vendorRFQs.map(rfq => (
                  <Link key={rfq.id} to={`/rfqs/${rfq.id}`} className={styles.rfqCard}>
                    <div className={styles.rfqHeader}>
                      <span className={styles.rfqTitle}>{rfq.title}</span>
                      <span className={`${styles.rfqStatus} ${styles[rfq.status]}`}>{rfq.status}</span>
                    </div>
                    <div className={styles.rfqMeta}>
                      <span>{rfq.category}</span>
                      <span>Deadline: {formatDate(rfq.deadline)}</span>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}