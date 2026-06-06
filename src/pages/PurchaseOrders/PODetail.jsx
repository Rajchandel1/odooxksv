import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Send, Printer, Mail, Package, Check, Truck, FileText } from 'lucide-react';
import { useData } from '../../context/DataContext';
import styles from './PODetail.module.css';

export default function PODetail() {
  const { id } = useParams();
  const { purchaseOrders, vendors, quotations, invoices, updatePurchaseOrder, addInvoice } = useData();
  const [showEmailModal, setShowEmailModal] = useState(false);

  const po = purchaseOrders.find(p => p.id === id);

  if (!po) {
    return (
      <div className={styles.notFound}>
        <h2>Purchase Order not found</h2>
        <Link to="/purchase-orders" className={styles.backLink}><ArrowLeft size={18} />Back to POs</Link>
      </div>
    );
  }

  const vendor = vendors.find(v => v.id === po.vendorId);
  const quotation = quotations.find(q => q.id === po.quotationId || q.id === po.quotationId);
  const invoice = invoices.find(i => i.poId === po.id);

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });
  };

  const handleSendPO = () => {
    updatePurchaseOrder({ ...po, status: 'sent' });
    alert('Purchase Order sent to vendor!');
  };

  const handleGenerateInvoice = () => {
    if (invoice) {
      alert('Invoice already exists for this PO');
      return;
    }
    const invoiceNumber = `INV-2024-${String(Date.now() % 10000).padStart(4, '0')}`;
    const taxAmount = po.totalAmount * 0.18;
    addInvoice({
      invoiceNumber,
      poId: po.id,
      rfqId: po.rfqId,
      vendorId: po.vendorId,
      amount: po.totalAmount,
      taxAmount,
      totalAmount: po.totalAmount + taxAmount,
      status: 'draft',
      dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
    });
    alert(`Invoice ${invoiceNumber} generated!`);
  };

  const handlePrint = () => {
    window.print();
  };

  const statusSteps = [
    { label: 'Created', icon: FileText, status: 'created' },
    { label: 'Sent', icon: Send, status: 'sent' },
    { label: 'Acknowledged', icon: Check, status: 'acknowledged' },
    { label: 'Fulfilled', icon: Package, status: 'fulfilled' },
  ];

  const currentStatusIndex = statusSteps.findIndex(s => s.status === po.status);

  return (
    <div className={styles.container}>
      <div className={styles.backNav}>
        <Link to="/purchase-orders" className={styles.backLink}><ArrowLeft size={18} />Back to POs</Link>
      </div>

      <div className={styles.header}>
        <div className={styles.headerContent}>
          <div className={styles.titleRow}>
            <h1>{po.poNumber}</h1>
            <span className={`${styles.statusBadge} ${styles[po.status]}`}>{po.status}</span>
          </div>
          <p className={styles.meta}>Created on {formatDate(po.createdAt)}</p>
        </div>
        <div className={styles.headerActions}>
          {po.status === 'created' && (
            <button className={styles.sendBtn} onClick={handleSendPO}><Send size={18} />Send to Vendor</button>
          )}
          <button className={styles.printBtn} onClick={handlePrint}><Printer size={18} />Print PO</button>
          <button className={styles.invoiceBtn} onClick={handleGenerateInvoice}><FileText size={18} />Generate Invoice</button>
        </div>
      </div>

      <div className={styles.progressBar}>
        {statusSteps.map((step, index) => (
          <div key={step.status} className={`${styles.progressStep} ${index <= currentStatusIndex ? styles.completed : ''}`}>
            <div className={styles.stepIcon}>
              <step.icon size={18} />
            </div>
            <span className={styles.stepLabel}>{step.label}</span>
            {index < statusSteps.length - 1 && <div className={styles.stepLine} />}
          </div>
        ))}
      </div>

      <div className={styles.contentGrid}>
        <div className={styles.mainContent}>
          <div className={styles.card}>
            <h2>Vendor Details</h2>
            <div className={styles.vendorInfo}>
              <div className={styles.vendorAvatar}>{vendor?.name.split(' ').map(n => n[0]).join('').slice(0, 2)}</div>
              <div className={styles.vendorDetails}>
                <span className={styles.vendorName}>{vendor?.name}</span>
                <span className={styles.vendorEmail}>{vendor?.email}</span>
                <span className={styles.vendorPhone}>{vendor?.phone}</span>
              </div>
            </div>
          </div>

          <div className={styles.card}>
            <h2>Order Items</h2>
            {quotation?.items && (
              <table className={styles.itemsTable}>
                <thead>
                  <tr><th>Item</th><th>Qty</th><th>Rate</th><th>Amount</th></tr>
                </thead>
                <tbody>
                  {quotation.items.map((item, i) => (
                    <tr key={i}>
                      <td>{item.name}</td>
                      <td>{item.quantity}</td>
                      <td>₹{item.unitPrice.toLocaleString()}</td>
                      <td>₹{(item.quantity * item.unitPrice).toLocaleString()}</td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr><td colSpan={3}>Subtotal</td><td>₹{po.totalAmount.toLocaleString()}</td></tr>
                  <tr><td colSpan={3}>Tax (18% GST)</td><td>₹{(po.totalAmount * 0.18).toLocaleString()}</td></tr>
                  <tr className={styles.totalRow}><td colSpan={3}>Total</td><td>₹{(po.totalAmount * 1.18).toLocaleString()}</td></tr>
                </tfoot>
              </table>
            )}
          </div>
        </div>

        <div className={styles.sidebar}>
          <div className={styles.card}>
            <h3>Order Summary</h3>
            <div className={styles.summary}>
              <div className={styles.summaryItem}><span>Subtotal</span><span>{formatCurrency(po.totalAmount)}</span></div>
              <div className={styles.summaryItem}><span>GST (18%)</span><span>{formatCurrency(po.totalAmount * 0.18)}</span></div>
              <div className={`${styles.summaryItem} ${styles.total}`}><span>Total</span><span>{formatCurrency(po.totalAmount * 1.18)}</span></div>
            </div>
          </div>

          {invoice && (
            <div className={styles.card}>
              <h3>Invoice</h3>
              <Link to={`/invoices/${invoice.id}`} className={styles.invoiceLink}>
                <FileText size={16} />
                {invoice.invoiceNumber}
              </Link>
              <span className={`${styles.invoiceStatus} ${styles[invoice.status]}`}>{invoice.status}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}