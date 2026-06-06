import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, Plus, Trash2, Users, Calendar, FileText, X } from 'lucide-react';
import { useData } from '../../context/DataContext';
import styles from './CreateRFQ.module.css';

const categories = ['Electronics', 'Office Supplies', 'Raw Materials', 'Services', 'Packaging', 'Other'];

export default function CreateRFQ() {
  const navigate = useNavigate();
  const { vendors, addRFQ } = useData();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'Electronics',
    items: [{ name: '', quantity: 1, specifications: '' }],
    assignedVendors: [],
    deadline: '',
  });

  const activeVendors = vendors.filter(v => v.status === 'active');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleItemChange = (index, field, value) => {
    const newItems = [...formData.items];
    newItems[index][field] = value;
    setFormData({ ...formData, items: newItems });
  };

  const addItem = () => {
    setFormData({
      ...formData,
      items: [...formData.items, { name: '', quantity: 1, specifications: '' }],
    });
  };

  const removeItem = (index) => {
    if (formData.items.length > 1) {
      setFormData({
        ...formData,
        items: formData.items.filter((_, i) => i !== index),
      });
    }
  };

  const toggleVendor = (vendorId) => {
    const isSelected = formData.assignedVendors.includes(vendorId);
    setFormData({
      ...formData,
      assignedVendors: isSelected
        ? formData.assignedVendors.filter(id => id !== vendorId)
        : [...formData.assignedVendors, vendorId],
    });
  };

  const handleSubmit = () => {
    if (!formData.title || !formData.deadline || formData.items.some(i => !i.name)) {
      alert('Please fill in all required fields');
      return;
    }

    const newRFQ = addRFQ({
      title: formData.title,
      description: formData.description,
      category: formData.category,
      items: formData.items.filter(i => i.name),
      assignedVendors: formData.assignedVendors,
      deadline: new Date(formData.deadline).toISOString(),
      status: formData.assignedVendors.length > 0 ? 'open' : 'draft',
      createdBy: '2',
    });

    navigate(`/rfqs/${newRFQ.id}`);
  };

  const getMinDate = () => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
  };

  return (
    <div className={styles.container}>
      <div className={styles.backNav}>
        <Link to="/rfqs" className={styles.backLink}>
          <ArrowLeft size={18} />
          Back to RFQs
        </Link>
      </div>

      <div className={styles.header}>
        <h1>Create New RFQ</h1>
        <p>Fill in the details to create a request for quotation</p>
      </div>

      <div className={styles.steps}>
        {['Basic Info', 'Line Items', 'Assign Vendors', 'Review'].map((label, i) => (
          <div key={i} className={`${styles.step} ${step > i + 1 ? styles.completed : ''} ${step === i + 1 ? styles.active : ''}`}>
            <div className={styles.stepNumber}>{step > i + 1 ? '✓' : i + 1}</div>
            <span>{label}</span>
          </div>
        ))}
      </div>

      <div className={styles.formSection}>
        {step === 1 && (
          <div className={styles.stepContent}>
            <h2>Basic Information</h2>
            <div className={styles.formGrid}>
              <div className={styles.formGroup}>
                <label>RFQ Title *</label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  placeholder="e.g., Office Laptop Procurement Q1 2024"
                />
              </div>
              <div className={styles.formGroup}>
                <label>Category</label>
                <select name="category" value={formData.category} onChange={handleChange}>
                  {categories.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>
              <div className={styles.formGroup} style={{ gridColumn: '1 / -1' }}>
                <label>Description</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  rows={4}
                  placeholder="Describe the procurement requirements in detail..."
                />
              </div>
              <div className={styles.formGroup}>
                <label>Deadline *</label>
                <input
                  type="date"
                  name="deadline"
                  value={formData.deadline}
                  onChange={handleChange}
                  min={getMinDate()}
                />
              </div>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className={styles.stepContent}>
            <h2>Line Items</h2>
            <p className={styles.stepDescription}>Add the products or services you need quotations for</p>
            
            <div className={styles.itemsList}>
              {formData.items.map((item, index) => (
                <div key={index} className={styles.itemCard}>
                  <div className={styles.itemHeader}>
                    <span className={styles.itemNumber}>Item {index + 1}</span>
                    {formData.items.length > 1 && (
                      <button type="button" className={styles.removeBtn} onClick={() => removeItem(index)}>
                        <Trash2 size={16} />
                      </button>
                    )}
                  </div>
                  <div className={styles.itemGrid}>
                    <div className={styles.formGroup}>
                      <label>Product/Service Name *</label>
                      <input
                        type="text"
                        value={item.name}
                        onChange={(e) => handleItemChange(index, 'name', e.target.value)}
                        placeholder="e.g., High-Performance Laptop"
                      />
                    </div>
                    <div className={styles.formGroup}>
                      <label>Quantity *</label>
                      <input
                        type="number"
                        value={item.quantity}
                        onChange={(e) => handleItemChange(index, 'quantity', parseInt(e.target.value) || 1)}
                        min="1"
                      />
                    </div>
                    <div className={styles.formGroup} style={{ gridColumn: '1 / -1' }}>
                      <label>Specifications</label>
                      <input
                        type="text"
                        value={item.specifications}
                        onChange={(e) => handleItemChange(index, 'specifications', e.target.value)}
                        placeholder="e.g., 16GB RAM, 512GB SSD, Intel i7"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <button type="button" className={styles.addItemBtn} onClick={addItem}>
              <Plus size={18} />
              Add Another Item
            </button>
          </div>
        )}

        {step === 3 && (
          <div className={styles.stepContent}>
            <h2>Assign Vendors</h2>
            <p className={styles.stepDescription}>Select vendors to send this RFQ to</p>
            
            <div className={styles.vendorGrid}>
              {activeVendors.length === 0 ? (
                <div className={styles.emptyVendors}>
                  <Users size={40} />
                  <p>No active vendors available</p>
                </div>
              ) : (
                activeVendors.map(vendor => (
                  <div
                    key={vendor.id}
                    className={`${styles.vendorCard} ${formData.assignedVendors.includes(vendor.id) ? styles.selected : ''}`}
                    onClick={() => toggleVendor(vendor.id)}
                  >
                    <div className={styles.vendorAvatar}>
                      {vendor.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                    </div>
                    <div className={styles.vendorInfo}>
                      <span className={styles.vendorName}>{vendor.name}</span>
                      <span className={styles.vendorCategory}>{vendor.category}</span>
                    </div>
                    <div className={styles.checkbox}>
                      {formData.assignedVendors.includes(vendor.id) && (
                        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                          <path d="M2.5 7L5.5 10L11.5 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className={styles.selectedCount}>
              {formData.assignedVendors.length} vendor(s) selected
            </div>
          </div>
        )}

        {step === 4 && (
          <div className={styles.stepContent}>
            <h2>Review & Submit</h2>
            <p className={styles.stepDescription}>Review your RFQ details before creating</p>
            
            <div className={styles.reviewCard}>
              <div className={styles.reviewSection}>
                <h3>Basic Information</h3>
                <div className={styles.reviewGrid}>
                  <div className={styles.reviewItem}>
                    <span className={styles.reviewLabel}>Title</span>
                    <span className={styles.reviewValue}>{formData.title}</span>
                  </div>
                  <div className={styles.reviewItem}>
                    <span className={styles.reviewLabel}>Category</span>
                    <span className={styles.reviewValue}>{formData.category}</span>
                  </div>
                  <div className={styles.reviewItem}>
                    <span className={styles.reviewLabel}>Deadline</span>
                    <span className={styles.reviewValue}>
                      {formData.deadline ? new Date(formData.deadline).toLocaleDateString('en-IN', { 
                        day: 'numeric', month: 'long', year: 'numeric' 
                      }) : 'Not set'}
                    </span>
                  </div>
                  <div className={styles.reviewItem} style={{ gridColumn: '1 / -1' }}>
                    <span className={styles.reviewLabel}>Description</span>
                    <span className={styles.reviewValue}>{formData.description || 'No description provided'}</span>
                  </div>
                </div>
              </div>

              <div className={styles.reviewSection}>
                <h3>Line Items ({formData.items.filter(i => i.name).length})</h3>
                <div className={styles.reviewItems}>
                  {formData.items.filter(i => i.name).map((item, i) => (
                    <div key={i} className={styles.reviewItem}>
                      <span>{item.name}</span>
                      <span className={styles.qty}>Qty: {item.quantity}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className={styles.reviewSection}>
                <h3>Assigned Vendors ({formData.assignedVendors.length})</h3>
                {formData.assignedVendors.length === 0 ? (
                  <p className={styles.noVendors}>No vendors assigned - RFQ will be saved as draft</p>
                ) : (
                  <div className={styles.reviewVendors}>
                    {formData.assignedVendors.map(id => {
                      const vendor = vendors.find(v => v.id === id);
                      return (
                        <span key={id} className={styles.vendorChip}>
                          {vendor?.name}
                        </span>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      <div className={styles.actions}>
        {step > 1 && (
          <button type="button" className={styles.backBtn} onClick={() => setStep(step - 1)}>
            Back
          </button>
        )}
        {step < 4 ? (
          <button type="button" className={styles.nextBtn} onClick={() => setStep(step + 1)}>
            Continue
          </button>
        ) : (
          <button type="button" className={styles.submitBtn} onClick={handleSubmit}>
            Create RFQ
          </button>
        )}
      </div>
    </div>
  );
}