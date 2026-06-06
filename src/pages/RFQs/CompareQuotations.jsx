import React, { useState, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Check, Clock, TrendingDown, Star, ArrowRight } from 'lucide-react';
import { useData } from '../../context/DataContext';
import styles from './CompareQuotations.module.css';

export default function CompareQuotations() {
  const { id } = useParams();
  const { rfqs, vendors, quotations, updateQuotation, updateRFQ } = useData();
  const [selectedQuotation, setSelectedQuotation] = useState(null);

  const rfq = rfqs.find(r => r.id === id);
  const rfqQuotations = quotations.filter(q => q.rfqId === rfq?.id);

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

  if (rfqQuotations.length === 0) {
    return (
      <div className={styles.container}>
        <div className={styles.backNav}>
          <Link to={`/rfqs/${id}`} className={styles.backLink}>
            <ArrowLeft size={18} />
            Back to RFQ
          </Link>
        </div>
        <div className={styles.emptyState}>
          <h2>No Quotations Available</h2>
          <p>No vendors have submitted quotations for this RFQ yet.</p>
        </div>
      </div>
    );
  }

  const lowestPrice = Math.min(...rfqQuotations.map(q => q.totalAmount));
  const earliestDelivery = rfqQuotations.reduce((min, q) => {
    const date = new Date(q.deliveryDate);
    return date < new Date(min) ? q.deliveryDate : min;
  }, rfqQuotations[0].deliveryDate);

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

  const handleSelectQuotation = (quotation) => {
    setSelectedQuotation(quotation.id);
  };

  const handleAwardQuotation = () => {
    if (!selectedQuotation) return;
    
    rfqQuotations.forEach(q => {
      if (q.id === selectedQuotation) {
        updateQuotation({ ...q, status: 'accepted' });
      } else {
        updateQuotation({ ...q, status: 'rejected' });
      }
    });
    
    updateRFQ({ ...rfq, status: 'awarded' });
    alert('Quotation awarded successfully!');
  };

  return (
    <div className={styles.container}>
      <div className={styles.backNav}>
        <Link to={`/rfqs/${id}`} className={styles.backLink}>
          <ArrowLeft size={18} />
          Back to RFQ
        </Link>
      </div>

      <div className={styles.header}>
        <div>
          <h1>Compare Quotations</h1>
          <p>{rfq.title} - {rfqQuotations.length} quotations received</p>
        </div>
        {selectedQuotation && (
          <button className={styles.awardBtn} onClick={handleAwardQuotation}>
            <Check size={18} />
            Award Quotation
          </button>
        )}
      </div>

      <div className={styles.summaryCards}>
        <div className={styles.summaryCard}>
          <span className={styles.summaryLabel}>Lowest Price</span>
          <span className={styles.summaryValue}>
            {formatCurrency(lowestPrice)}
          </span>
        </div>
        <div className={styles.summaryCard}>
          <span className={styles.summaryLabel}>Quotations</span>
          <span className={styles.summaryValue}>{rfqQuotations.length}</span>
        </div>
        <div className={styles.summaryCard}>
          <span className={styles.summaryLabel}>Avg. Price</span>
          <span className={styles.summaryValue}>
            {formatCurrency(rfqQuotations.reduce((s, q) => s + q.totalAmount, 0) / rfqQuotations.length)}
          </span>
        </div>
      </div>

      <div className={styles.comparisonTable}>
        <div className={styles.tableHeader}>
          <div className={styles.headerCell}>Vendor</div>
          {rfqQuotations.map(q => {
            const vendor = vendors.find(v => v.id === q.vendorId);
            return (
              <div key={q.id} className={`${styles.quoteColumn} ${selectedQuotation === q.id ? styles.selected : ''}`}>
                <div className={styles.vendorHeader}>
                  <div className={styles.vendorAvatar}>
                    {vendor?.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                  </div>
                  <div className={styles.vendorName}>{vendor?.name}</div>
                  <div className={styles.vendorRating}>
                    {Array.from({ length: 5 }, (_, i) => (
                      <Star key={i} size={12} fill={i < Math.floor(vendor?.rating || 0) ? 'var(--color-accent)' : 'none'} stroke={i < Math.floor(vendor?.rating || 0) ? 'var(--color-accent)' : 'var(--color-border)'} />
                    ))}
                    <span>{vendor?.rating.toFixed(1)}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className={styles.tableRow}>
          <div className={styles.rowLabel}>Total Price</div>
          {rfqQuotations.map(q => (
            <div key={q.id} className={`${styles.quoteColumn} ${selectedQuotation === q.id ? styles.selected : ''}`}>
              <div className={`${styles.cellValue} ${q.totalAmount === lowestPrice ? styles.lowest : ''}`}>
                {q.totalAmount === lowestPrice && <TrendingDown size={14} />}
                {formatCurrency(q.totalAmount)}
              </div>
            </div>
          ))}
        </div>

        <div className={styles.tableRow}>
          <div className={styles.rowLabel}>Delivery Date</div>
          {rfqQuotations.map(q => (
            <div key={q.id} className={`${styles.quoteColumn} ${selectedQuotation === q.id ? styles.selected : ''}`}>
              <div className={`${styles.cellValue} ${q.deliveryDate === earliestDelivery ? styles.fastest : ''}`}>
                {q.deliveryDate === earliestDelivery && <Clock size={14} />}
                {formatDate(q.deliveryDate)}
              </div>
            </div>
          ))}
        </div>

        <div className={styles.tableRow}>
          <div className={styles.rowLabel}>Valid Until</div>
          {rfqQuotations.map(q => (
            <div key={q.id} className={`${styles.quoteColumn} ${selectedQuotation === q.id ? styles.selected : ''}`}>
              <div className={styles.cellValue}>{formatDate(q.validUntil)}</div>
            </div>
          ))}
        </div>

        {rfq.items.map((item, itemIndex) => (
          <div key={itemIndex} className={styles.tableRow}>
            <div className={styles.rowLabel}>{item.name} (Qty: {item.quantity})</div>
            {rfqQuotations.map(q => {
              const quoteItem = q.items.find(i => i.name === item.name);
              const isLowest = rfqQuotations.every(otherQ => {
                const otherItem = otherQ.items.find(i => i.name === item.name);
                return !otherItem || quoteItem?.unitPrice <= otherItem?.unitPrice;
              });
              return (
                <div key={q.id} className={`${styles.quoteColumn} ${selectedQuotation === q.id ? styles.selected : ''}`}>
                  <div className={`${styles.cellValue} ${isLowest ? styles.lowest : ''}`}>
                    {quoteItem ? `₹${quoteItem.unitPrice.toLocaleString()}/unit` : '-'}
                  </div>
                </div>
              );
            })}
          </div>
        ))}

        <div className={styles.tableRow}>
          <div className={styles.rowLabel}>Notes</div>
          {rfqQuotations.map(q => (
            <div key={q.id} className={`${styles.quoteColumn} ${selectedQuotation === q.id ? styles.selected : ''}`}>
              <div className={styles.notesCell}>{q.notes || 'No notes'}</div>
            </div>
          ))}
        </div>

        <div className={styles.tableRow}>
          <div className={styles.rowLabel}>Action</div>
          {rfqQuotations.map(q => (
            <div key={q.id} className={`${styles.quoteColumn} ${selectedQuotation === q.id ? styles.selected : ''}`}>
              <button
                className={`${styles.selectBtn} ${selectedQuotation === q.id ? styles.selected : ''}`}
                onClick={() => handleSelectQuotation(q.id)}
              >
                {selectedQuotation === q.id ? (
                  <>
                    <Check size={16} />
                    Selected
                  </>
                ) : (
                  <>
                    Select
                    <ArrowRight size={16} />
                  </>
                )}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}