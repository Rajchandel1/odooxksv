import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Check, X, Clock, FileText, ShoppingCart, ArrowRight, MessageSquare } from 'lucide-react';
import { useData } from '../../context/DataContext';
import styles from './Approvals.module.css';

export default function Approvals() {
  const { quotations, rfqs, vendors, updateQuotation, addPurchaseOrder, addInvoice } = useData();
  const [showApproveModal, setShowApproveModal] = useState(false);
  const [showRejectModal, setShowRejectModal] = useState(false);
  const [selectedQuotation, setSelectedQuotation] = useState(null);
  const [remarks, setRemarks] = useState('');

  const pendingQuotations = useMemo(() => {
    return quotations.filter(q => q.status === 'under_review');
  }, [quotations]);

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
  };

  const handleApprove = () => {
    if (!selectedQuotation) return;
    updateQuotation({ ...selectedQuotation, status: 'accepted', remarks });
    
    // Create PO and Invoice
    const poNumber = `PO-2024-${String(Date.now() % 10000).padStart(4, '0')}`;
    addPurchaseOrder({
      poNumber,
      quotationId: selectedQuotation.id,
      rfqId: selectedQuotation.rfqId,
      vendorId: selectedQuotation.vendorId,
      totalAmount: selectedQuotation.totalAmount,
      status: 'created',
    });

    setShowApproveModal(false);
    setSelectedQuotation(null);
    setRemarks('');
    alert(`Quotation approved! Purchase Order ${poNumber} has been created.`);
  };

  const handleReject = () => {
    if (!selectedQuotation || !remarks.trim()) {
      alert('Please provide a reason for rejection');
      return;
    }
    updateQuotation({ ...selectedQuotation, status: 'rejected', remarks });
    setShowRejectModal(false);
    setSelectedQuotation(null);
    setRemarks('');
    alert('Quotation rejected');
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div className={styles.headerContent}>
          <h1>Approval Workflow</h1>
          <p>Review and approve pending quotations</p>
        </div>
        <div className={styles.pendingCount}>{pendingQuotations.length} pending</div>
      </div>

      {pendingQuotations.length === 0 ? (
        <div className={styles.emptyState}>
          <Check size={48} />
          <h3>All Caught Up!</h3>
          <p>No quotations pending approval</p>
        </div>
      ) : (
        <div className={styles.approvalsList}>
          {pendingQuotations.map((q, index) => {
            const rfq = rfqs.find(r => r.id === q.rfqId);
            const vendor = vendors.find(v => v.id === q.vendorId);
            return (
              <div key={q.id} className={styles.approvalCard} style={{ animationDelay: `${index * 50}ms` }}>
                <div className={styles.cardHeader}>
                  <div className={styles.rfqInfo}>
                    <span className={styles.rfqTitle}>{rfq?.title}</span>
                    <span className={styles.rfqCategory}>{rfq?.category}</span>
                  </div>
                  <div className={styles.statusBadge}>
                    <Clock size={14} />
                    Pending Review
                  </div>
                </div>

                <div className={styles.cardBody}>
                  <div className={styles.vendorSection}>
                    <div className={styles.vendorAvatar}>{vendor?.name.split(' ').map(n => n[0]).join('').slice(0, 2)}</div>
                    <div className={styles.vendorDetails}>
                      <span className={styles.vendorName}>{vendor?.name}</span>
                      <span className={styles.vendorCategory}>{vendor?.category}</span>
                    </div>
                  </div>

                  <div className={styles.amountSection}>
                    <span className={styles.amountLabel}>Quotation Amount</span>
                    <span className={styles.amountValue}>{formatCurrency(q.totalAmount)}</span>
                    <span className={styles.deliveryDate}>Delivery by {formatDate(q.deliveryDate)}</span>
                  </div>

                  <div className={styles.itemsSection}>
                    <span className={styles.itemsLabel}>Items ({q.items.length})</span>
                    <div className={styles.itemsList}>
                      {q.items.slice(0, 3).map((item, i) => (
                        <div key={i} className={styles.itemRow}>
                          <span>{item.name}</span>
                          <span>×{item.quantity}</span>
                          <span>₹{item.unitPrice.toLocaleString()}</span>
                        </div>
                      ))}
                      {q.items.length > 3 && <span className={styles.moreItems}>+{q.items.length - 3} more items</span>}
                    </div>
                  </div>

                  {q.notes && (
                    <div className={styles.notesSection}>
                      <MessageSquare size={14} />
                      <span>{q.notes}</span>
                    </div>
                  )}
                </div>

                <div className={styles.cardActions}>
                  <button className={styles.rejectBtn} onClick={() => { setSelectedQuotation(q); setShowRejectModal(true); }}>
                    <X size={18} />
                    Reject
                  </button>
                  <button className={styles.approveBtn} onClick={() => { setSelectedQuotation(q); setShowApproveModal(true); }}>
                    <Check size={18} />
                    Approve
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {showApproveModal && (
        <div className={styles.modalOverlay} onClick={() => setShowApproveModal(false)}>
          <div className={styles.modal} onClick={e => e.stopPropagation()}>
            <div className={styles.modalHeader}>
              <h2>Approve Quotation</h2>
              <button onClick={() => setShowApproveModal(false)}><X size={20} /></button>
            </div>
            <div className={styles.modalBody}>
              <p>You are about to approve this quotation. A Purchase Order will be automatically generated.</p>
              <div className={styles.formGroup}>
                <label>Remarks (Optional)</label>
                <textarea value={remarks} onChange={(e) => setRemarks(e.target.value)} rows={3} placeholder="Add any remarks..." />
              </div>
            </div>
            <div className={styles.modalActions}>
              <button className={styles.cancelBtn} onClick={() => setShowApproveModal(false)}>Cancel</button>
              <button className={styles.confirmBtn} onClick={handleApprove}>Approve</button>
            </div>
          </div>
        </div>
      )}

      {showRejectModal && (
        <div className={styles.modalOverlay} onClick={() => setShowRejectModal(false)}>
          <div className={styles.modal} onClick={e => e.stopPropagation()}>
            <div className={styles.modalHeader}>
              <h2>Reject Quotation</h2>
              <button onClick={() => setShowRejectModal(false)}><X size={20} /></button>
            </div>
            <div className={styles.modalBody}>
              <p>Please provide a reason for rejecting this quotation.</p>
              <div className={styles.formGroup}>
                <label>Reason for Rejection *</label>
                <textarea value={remarks} onChange={(e) => setRemarks(e.target.value)} rows={4} placeholder="Enter the reason..." required />
              </div>
            </div>
            <div className={styles.modalActions}>
              <button className={styles.cancelBtn} onClick={() => setShowRejectModal(false)}>Cancel</button>
              <button className={styles.rejectConfirmBtn} onClick={handleReject}>Reject Quotation</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}