import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Calendar, Users, FileText, Send, BarChart2, Check, Clock, X } from 'lucide-react';
import { useData } from '../../context/DataContext';
import styles from './RFQDetail.module.css';

export default function RFQDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { rfqs, vendors, quotations, updateRFQ } = useData();
  const [showSendModal, setShowSendModal] = useState(false);

  const rfq = rfqs.find(r => r.id === id);

  if (!rfq) {
    return (
      <div className={styles.notFound}>
        <h2>RFQ not found</h2>
        <Link to="/rfqs" className={styles.backLink}>
          <ArrowLeft size={18} />
          Back to RFQs
        </Link>
      </div>
    );
  }

  const assignedVendorDetails = rfq.assignedVendors.map(vId => vendors.find(v => v.id === vId)).filter(Boolean);
  const rfqQuotations = quotations.filter(q => q.rfqId === rfq.id);

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  };

  const getStatusClass = (status) => {
    return styles[`status${status.charAt(0).toUpperCase() + status.slice(1)}`];
  };

  const handleStatusChange = (newStatus) => {
    updateRFQ({ ...rfq, status: newStatus });
    setShowSendModal(false);
  };

  const getTimelineSteps = () => {
    const steps = [
      { label: 'Created', date: rfq.createdAt, completed: true },
      { label: 'Sent to Vendors', date: rfq.status !== 'draft' ? rfq.createdAt : null, completed: rfq.status !== 'draft' },
      { label: 'Quotations Received', date: rfqQuotations.length > 0 ? rfqQuotations[0].submittedAt : null, completed: rfqQuotations.length > 0 },
      { label: 'Awarded', date: rfq.status === 'awarded' ? new Date().toISOString() : null, completed: rfq.status === 'awarded' },
    ];
    return steps;
  };

  const timeline = getTimelineSteps();

  return (
    <div className={styles.container}>
      <div className={styles.backNav}>
        <Link to="/rfqs" className={styles.backLink}>
          <ArrowLeft size={18} />
          Back to RFQs
        </Link>
      </div>

      <div className={styles.header}>
        <div className={styles.headerContent}>
          <div className={styles.titleRow}>
            <h1>{rfq.title}</h1>
            <span className={`${styles.statusBadge} ${getStatusClass(rfq.status)}`}>
              {rfq.status}
            </span>
          </div>
          <p className={styles.description}>{rfq.description}</p>
          <div className={styles.metaRow}>
            <span className={styles.metaItem}>
              <Calendar size={14} />
              Deadline: {formatDate(rfq.deadline)}
            </span>
            <span className={styles.metaItem}>
              <FileText size={14} />
              {rfq.items.length} items
            </span>
            <span className={styles.metaItem}>
              <Users size={14} />
              {assignedVendorDetails.length} vendors
            </span>
            <span className={styles.metaItem}>
              <BarChart2 size={14} />
              {rfqQuotations.length} quotations
            </span>
          </div>
        </div>
        <div className={styles.headerActions}>
          {rfq.status === 'draft' && (
            <button className={styles.sendBtn} onClick={() => setShowSendModal(true)}>
              <Send size={18} />
              Send to Vendors
            </button>
          )}
          {rfqQuotations.length > 0 && (
            <Link to={`/rfqs/${id}/compare`} className={styles.compareBtn}>
              <BarChart2 size={18} />
              Compare Quotations
            </Link>
          )}
        </div>
      </div>

      <div className={styles.timeline}>
        <h3>Progress Timeline</h3>
        <div className={styles.timelineSteps}>
          {timeline.map((step, index) => (
            <div key={index} className={`${styles.timelineStep} ${step.completed ? styles.completed : ''}`}>
              <div className={styles.stepDot}>
                {step.completed && <Check size={14} />}
              </div>
              <div className={styles.stepContent}>
                <span className={styles.stepLabel}>{step.label}</span>
                {step.date && (
                  <span className={styles.stepDate}>{formatDate(step.date)}</span>
                )}
              </div>
              {index < timeline.length - 1 && <div className={styles.stepLine} />}
            </div>
          ))}
        </div>
      </div>

      <div className={styles.contentGrid}>
        <div className={styles.section}>
          <h2>Line Items</h2>
          <div className={styles.itemsTable}>
            <table>
              <thead>
                <tr>
                  <th>#</th>
                  <th>Item Name</th>
                  <th>Quantity</th>
                  <th>Specifications</th>
                </tr>
              </thead>
              <tbody>
                {rfq.items.map((item, index) => (
                  <tr key={index}>
                    <td>{index + 1}</td>
                    <td className={styles.itemName}>{item.name}</td>
                    <td>{item.quantity}</td>
                    <td>{item.specifications || '-'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className={styles.section}>
          <h2>Assigned Vendors</h2>
          {assignedVendorDetails.length === 0 ? (
            <div className={styles.emptyVendors}>
              <Users size={32} />
              <p>No vendors assigned</p>
            </div>
          ) : (
            <div className={styles.vendorList}>
              {assignedVendorDetails.map(vendor => (
                <div key={vendor.id} className={styles.vendorCard}>
                  <div className={styles.vendorAvatar}>
                    {vendor.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                  </div>
                  <div className={styles.vendorInfo}>
                    <span className={styles.vendorName}>{vendor.name}</span>
                    <span className={styles.vendorCategory}>{vendor.category}</span>
                  </div>
                  <span className={`${styles.vendorStatus} ${styles[vendor.status]}`}>
                    {vendor.status}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className={styles.section} style={{ marginTop: 24 }}>
        <h2>Received Quotations ({rfqQuotations.length})</h2>
        {rfqQuotations.length === 0 ? (
          <div className={styles.emptyQuotations}>
            <FileText size={40} />
            <p>No quotations received yet</p>
            <span>Vendors will submit quotations once they receive the RFQ</span>
          </div>
        ) : (
          <div className={styles.quotationsList}>
            {rfqQuotations.map(q => {
              const vendor = vendors.find(v => v.id === q.vendorId);
              return (
                <div key={q.id} className={styles.quotationCard}>
                  <div className={styles.quotationHeader}>
                    <span className={styles.quotationVendor}>{vendor?.name}</span>
                    <span className={`${styles.quotationStatus} ${styles[q.status]}`}>
                      {q.status}
                    </span>
                  </div>
                  <div className={styles.quotationDetails}>
                    <span>Total: ₹{q.totalAmount.toLocaleString()}</span>
                    <span>Delivery: {formatDate(q.deliveryDate)}</span>
                    <span>Submitted: {formatDate(q.submittedAt)}</span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {showSendModal && (
        <div className={styles.modalOverlay} onClick={() => setShowSendModal(false)}>
          <div className={styles.modal} onClick={e => e.stopPropagation()}>
            <div className={styles.modalHeader}>
              <h2>Send RFQ to Vendors</h2>
              <button onClick={() => setShowSendModal(false)}>
                <X size={20} />
              </button>
            </div>
            <div className={styles.modalBody}>
              <p>Are you sure you want to send this RFQ to {assignedVendorDetails.length} vendor(s)?</p>
              <div className={styles.vendorPreview}>
                {assignedVendorDetails.map(v => (
                  <span key={v.id} className={styles.vendorChip}>{v.name}</span>
                ))}
              </div>
            </div>
            <div className={styles.modalActions}>
              <button className={styles.cancelBtn} onClick={() => setShowSendModal(false)}>
                Cancel
              </button>
              <button className={styles.confirmBtn} onClick={() => handleStatusChange('open')}>
                Send RFQ
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}