import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Send, Printer, Download, Mail, Check } from 'lucide-react';
import jsPDF from 'jspdf';
import { useData } from '../../context/DataContext';
import styles from './InvoiceDetail.module.css';

export default function InvoiceDetail() {
  const { id } = useParams();
  const { invoices, vendors, purchaseOrders, quotations, updateInvoice } = useData();
  const [showEmailModal, setShowEmailModal] = useState(false);

  const invoice = invoices.find(inv => inv.id === id);

  if (!invoice) {
    return (
      <div className={styles.notFound}>
        <h2>Invoice not found</h2>
        <Link to="/invoices" className={styles.backLink}><ArrowLeft size={18} />Back to Invoices</Link>
      </div>
    );
  }

  const vendor = vendors.find(v => v.id === invoice.vendorId);
  const po = purchaseOrders.find(p => p.id === invoice.poId);
  const quotation = quotations.find(q => q.id === invoice.quotationId);

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });
  };

  const handleDownloadPDF = () => {
    const doc = new jsPDF();
    
    doc.setFontSize(24);
    doc.setTextColor(30, 58, 95);
    doc.text('INVOICE', 20, 30);
    
    doc.setFontSize(12);
    doc.setTextColor(100, 100, 100);
    doc.text('VendorBridge ERP', 20, 45);
    doc.text('123 Business Park, Mumbai, India', 20, 52);
    doc.text('GST: 27AAAAA0000A1ZA', 20, 59);
    
    doc.setFontSize(10);
    doc.text(`Invoice #: ${invoice.invoiceNumber}`, 150, 30);
    doc.text(`Date: ${formatDate(invoice.createdAt)}`, 150, 37);
    doc.text(`Due: ${formatDate(invoice.dueDate)}`, 150, 44);
    
    doc.setDrawColor(200, 200, 200);
    doc.line(20, 70, 190, 70);
    
    doc.setFontSize(12);
    doc.setTextColor(30, 58, 95);
    doc.text('Bill To:', 20, 80);
    doc.setFontSize(10);
    doc.setTextColor(50, 50, 50);
    doc.text(vendor?.name || 'Vendor', 20, 88);
    doc.text(vendor?.address || '', 20, 95);
    doc.text(`GST: ${vendor?.gstNumber || ''}`, 20, 102);
    
    doc.setDrawColor(200, 200, 200);
    doc.line(20, 115, 190, 115);
    
    doc.setFontSize(10);
    doc.setTextColor(100, 100, 100);
    doc.text('Description', 20, 125);
    doc.text('Amount', 150, 125);
    
    doc.setTextColor(50, 50, 50);
    doc.text(`Purchase Order: ${po?.poNumber || 'N/A'}`, 20, 135);
    doc.text(formatCurrency(invoice.amount), 150, 135);
    
    doc.line(20, 150, 190, 150);
    
    doc.text('Subtotal:', 130, 160);
    doc.text(formatCurrency(invoice.amount), 150, 160);
    doc.text('GST (18%):', 130, 168);
    doc.text(formatCurrency(invoice.taxAmount), 150, 168);
    
    doc.setFontSize(12);
    doc.setTextColor(30, 58, 95);
    doc.text('Total:', 130, 180);
    doc.text(formatCurrency(invoice.totalAmount), 150, 180);
    
    doc.setFontSize(8);
    doc.setTextColor(100, 100, 100);
    doc.text('Thank you for your business!', 105, 220, { align: 'center' });
    
    doc.save(`${invoice.invoiceNumber}.pdf`);
  };

  const handlePrint = () => {
    window.print();
  };

  const handleSendEmail = () => {
    updateInvoice({ ...invoice, status: 'sent' });
    setShowEmailModal(false);
    alert(`Invoice sent to ${vendor?.email}!`);
  };

  const handleMarkPaid = () => {
    updateInvoice({ ...invoice, status: 'paid' });
    alert('Invoice marked as paid!');
  };

  return (
    <div className={styles.container}>
      <div className={styles.backNav}>
        <Link to="/invoices" className={styles.backLink}><ArrowLeft size={18} />Back to Invoices</Link>
      </div>

      <div className={styles.header}>
        <div className={styles.headerContent}>
          <div className={styles.titleRow}>
            <h1>{invoice.invoiceNumber}</h1>
            <span className={`${styles.statusBadge} ${styles[invoice.status]}`}>{invoice.status}</span>
          </div>
          <p className={styles.meta}>Created on {formatDate(invoice.createdAt)} | Due: {formatDate(invoice.dueDate)}</p>
        </div>
        <div className={styles.headerActions}>
          {invoice.status !== 'sent' && invoice.status !== 'paid' && (
            <button className={styles.sendBtn} onClick={() => setShowEmailModal(true)}><Send size={18} />Send</button>
          )}
          <button className={styles.printBtn} onClick={handlePrint}><Printer size={18} />Print</button>
          <button className={styles.downloadBtn} onClick={handleDownloadPDF}><Download size={18} />Download PDF</button>
          {invoice.status === 'sent' && (
            <button className={styles.paidBtn} onClick={handleMarkPaid}><Check size={18} />Mark Paid</button>
          )}
        </div>
      </div>

      <div className={styles.documentPreview}>
        <div className={styles.documentHeader}>
          <div className={styles.companyInfo}>
            <h2>VendorBridge</h2>
            <p>123 Business Park, Mumbai, India</p>
            <p>GST: 27AAAAA0000A1ZA</p>
          </div>
          <div className={styles.invoiceInfo}>
            <h1>INVOICE</h1>
            <p><strong>#{invoice.invoiceNumber}</strong></p>
            <p>Date: {formatDate(invoice.createdAt)}</p>
            <p>Due Date: {formatDate(invoice.dueDate)}</p>
          </div>
        </div>

        <div className={styles.billTo}>
          <h3>Bill To:</h3>
          <p className={styles.vendorName}>{vendor?.name}</p>
          <p>{vendor?.address}</p>
          <p>GST: {vendor?.gstNumber}</p>
        </div>

        <div className={styles.itemsTable}>
          <div className={styles.tableHeader}>
            <span>Description</span>
            <span>Amount</span>
          </div>
          <div className={styles.tableRow}>
            <span>Purchase Order: {po?.poNumber}</span>
            <span>{formatCurrency(invoice.amount)}</span>
          </div>
          <div className={styles.tableFooter}>
            <div className={styles.subtotal}><span>Subtotal</span><span>{formatCurrency(invoice.amount)}</span></div>
            <div className={styles.tax}><span>GST (18%)</span><span>{formatCurrency(invoice.taxAmount)}</span></div>
            <div className={styles.total}><span>Total</span><span>{formatCurrency(invoice.totalAmount)}</span></div>
          </div>
        </div>

        <div className={styles.footer}>
          <p>Thank you for your business!</p>
        </div>
      </div>

      {showEmailModal && (
        <div className={styles.modalOverlay} onClick={() => setShowEmailModal(false)}>
          <div className={styles.modal} onClick={e => e.stopPropagation()}>
            <div className={styles.modalHeader}>
              <h2>Send Invoice</h2>
              <button onClick={() => setShowEmailModal(false)}>×</button>
            </div>
            <div className={styles.modalBody}>
              <p>Send this invoice to <strong>{vendor?.email}</strong>?</p>
              <div className={styles.emailPreview}>
                <div className={styles.emailField}><span>To:</span><span>{vendor?.email}</span></div>
                <div className={styles.emailField}><span>Subject:</span><span>Invoice {invoice.invoiceNumber} from VendorBridge</span></div>
              </div>
            </div>
            <div className={styles.modalActions}>
              <button className={styles.cancelBtn} onClick={() => setShowEmailModal(false)}>Cancel</button>
              <button className={styles.confirmBtn} onClick={handleSendEmail}>Send Invoice</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}