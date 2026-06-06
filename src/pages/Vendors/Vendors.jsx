import React, { useState, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Plus, Search, Filter, Star, ChevronDown, Mail, Phone, MapPin, MoreVertical, Edit, Trash2, Eye, X } from 'lucide-react';
import { useData } from '../../context/DataContext';
import styles from './Vendors.module.css';

const categories = ['All', 'Electronics', 'Office Supplies', 'Raw Materials', 'Services', 'Packaging'];
const statusOptions = ['active', 'inactive', 'pending'];

export default function Vendors() {
  const { vendors, addVendor, updateVendor, deleteVendor } = useData();
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState(searchParams.get('search') || '');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingVendor, setEditingVendor] = useState(null);
  const [showFilters, setShowFilters] = useState(false);

  const filteredVendors = useMemo(() => {
    return vendors.filter(vendor => {
      const matchesSearch = vendor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        vendor.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
        vendor.gstNumber.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || vendor.category === selectedCategory;
      const matchesStatus = selectedStatus === 'all' || vendor.status === selectedStatus;
      return matchesSearch && matchesCategory && matchesStatus;
    });
  }, [vendors, searchQuery, selectedCategory, selectedStatus]);

  const handleAddVendor = (vendorData) => {
    if (editingVendor) {
      updateVendor({ ...editingVendor, ...vendorData });
    } else {
      addVendor(vendorData);
    }
    setShowAddModal(false);
    setEditingVendor(null);
  };

  const handleDeleteVendor = (id) => {
    if (confirm('Are you sure you want to delete this vendor?')) {
      deleteVendor(id);
    }
  };

  const getStatusClass = (status) => {
    return styles[`status${status.charAt(0).toUpperCase() + status.slice(1)}`];
  };

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        size={14}
        fill={i < Math.floor(rating) ? 'var(--color-accent)' : 'none'}
        stroke={i < Math.floor(rating) ? 'var(--color-accent)' : 'var(--color-border)'}
      />
    ));
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div className={styles.headerContent}>
          <h1>Vendor Management</h1>
          <p>Manage your vendor relationships and track performance</p>
        </div>
        <button className={styles.addBtn} onClick={() => setShowAddModal(true)}>
          <Plus size={18} />
          Add Vendor
        </button>
      </div>

      <div className={styles.toolbar}>
        <div className={styles.searchBox}>
          <Search size={18} />
          <input
            type="text"
            placeholder="Search vendors by name, email, or GST..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <button 
          className={`${styles.filterBtn} ${showFilters ? styles.active : ''}`}
          onClick={() => setShowFilters(!showFilters)}
        >
          <Filter size={18} />
          Filters
          <ChevronDown size={16} />
        </button>
      </div>

      {showFilters && (
        <div className={styles.filters}>
          <div className={styles.filterGroup}>
            <label>Category</label>
            <div className={styles.filterOptions}>
              {categories.map(cat => (
                <button
                  key={cat}
                  className={`${styles.filterChip} ${selectedCategory === cat ? styles.selected : ''}`}
                  onClick={() => setSelectedCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
          <div className={styles.filterGroup}>
            <label>Status</label>
            <div className={styles.filterOptions}>
              <button
                className={`${styles.filterChip} ${selectedStatus === 'all' ? styles.selected : ''}`}
                onClick={() => setSelectedStatus('all')}
              >
                All
              </button>
              {statusOptions.map(status => (
                <button
                  key={status}
                  className={`${styles.filterChip} ${selectedStatus === status ? styles.selected : ''}`}
                  onClick={() => setSelectedStatus(status)}
                >
                  {status.charAt(0).toUpperCase() + status.slice(1)}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      <div className={styles.tableWrapper}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Vendor Name</th>
              <th>Category</th>
              <th>Contact</th>
              <th>GST Number</th>
              <th>Rating</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredVendors.length === 0 ? (
              <tr>
                <td colSpan={7} className={styles.emptyState}>
                  <div className={styles.emptyContent}>
                    <p>No vendors found</p>
                    <button onClick={() => setShowAddModal(true)} className={styles.emptyAction}>
                      Add your first vendor
                    </button>
                  </div>
                </td>
              </tr>
            ) : (
              filteredVendors.map((vendor, index) => (
                <tr key={vendor.id} style={{ animationDelay: `${index * 50}ms` }}>
                  <td>
                    <Link to={`/vendors/${vendor.id}`} className={styles.vendorName}>
                      <div className={styles.avatar}>
                        {vendor.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                      </div>
                      <span>{vendor.name}</span>
                    </Link>
                  </td>
                  <td>
                    <span className={styles.categoryBadge}>{vendor.category}</span>
                  </td>
                  <td>
                    <div className={styles.contactInfo}>
                      <span><Mail size={14} /> {vendor.email}</span>
                      <span><Phone size={14} /> {vendor.phone}</span>
                    </div>
                  </td>
                  <td>
                    <span className={styles.gstNumber}>{vendor.gstNumber}</span>
                  </td>
                  <td>
                    <div className={styles.rating}>
                      {renderStars(vendor.rating)}
                      <span className={styles.ratingValue}>{vendor.rating.toFixed(1)}</span>
                    </div>
                  </td>
                  <td>
                    <span className={`${styles.statusBadge} ${getStatusClass(vendor.status)}`}>
                      {vendor.status}
                    </span>
                  </td>
                  <td>
                    <div className={styles.actions}>
                      <Link to={`/vendors/${vendor.id}`} className={styles.actionBtn} title="View">
                        <Eye size={16} />
                      </Link>
                      <button 
                        className={styles.actionBtn} 
                        title="Edit"
                        onClick={() => { setEditingVendor(vendor); setShowAddModal(true); }}
                      >
                        <Edit size={16} />
                      </button>
                      <button 
                        className={`${styles.actionBtn} ${styles.danger}`}
                        title="Delete"
                        onClick={() => handleDeleteVendor(vendor.id)}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className={styles.pagination}>
        <span className={styles.paginationInfo}>
          Showing {filteredVendors.length} of {vendors.length} vendors
        </span>
      </div>

      {showAddModal && (
        <VendorModal
          vendor={editingVendor}
          onClose={() => { setShowAddModal(false); setEditingVendor(null); }}
          onSave={handleAddVendor}
        />
      )}
    </div>
  );
}

function VendorModal({ vendor, onClose, onSave }) {
  const [formData, setFormData] = useState(vendor || {
    name: '',
    email: '',
    phone: '',
    gstNumber: '',
    category: 'Electronics',
    address: '',
    status: 'active',
    rating: 4.0,
  });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    setErrors({ ...errors, [name]: '' });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};
    if (!formData.name) newErrors.name = 'Name is required';
    if (!formData.email) newErrors.email = 'Email is required';
    if (!formData.gstNumber) newErrors.gstNumber = 'GST number is required';
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    onSave(formData);
  };

  return (
    <div className={styles.modalOverlay} onClick={onClose}>
      <div className={styles.modal} onClick={e => e.stopPropagation()}>
        <div className={styles.modalHeader}>
          <h2>{vendor ? 'Edit Vendor' : 'Add New Vendor'}</h2>
          <button className={styles.closeBtn} onClick={onClose}>
            <X size={20} />
          </button>
        </div>
        <form onSubmit={handleSubmit} className={styles.modalForm}>
          <div className={styles.formRow}>
            <div className={styles.formGroup}>
              <label>Vendor Name *</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className={errors.name ? styles.error : ''}
                placeholder="Enter vendor name"
              />
              {errors.name && <span className={styles.errorText}>{errors.name}</span>}
            </div>
            <div className={styles.formGroup}>
              <label>Category</label>
              <select name="category" value={formData.category} onChange={handleChange}>
                {categories.slice(1).map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>
          </div>

          <div className={styles.formRow}>
            <div className={styles.formGroup}>
              <label>Email Address *</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className={errors.email ? styles.error : ''}
                placeholder="vendor@company.com"
              />
              {errors.email && <span className={styles.errorText}>{errors.email}</span>}
            </div>
            <div className={styles.formGroup}>
              <label>Phone Number</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="+91 98765 43210"
              />
            </div>
          </div>

          <div className={styles.formRow}>
            <div className={styles.formGroup}>
              <label>GST Number *</label>
              <input
                type="text"
                name="gstNumber"
                value={formData.gstNumber}
                onChange={handleChange}
                className={errors.gstNumber ? styles.error : ''}
                placeholder="27AABCU9603R1ZM"
              />
              {errors.gstNumber && <span className={styles.errorText}>{errors.gstNumber}</span>}
            </div>
            <div className={styles.formGroup}>
              <label>Status</label>
              <select name="status" value={formData.status} onChange={handleChange}>
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
                <option value="pending">Pending</option>
              </select>
            </div>
          </div>

          <div className={styles.formGroup}>
            <label>Address</label>
            <textarea
              name="address"
              value={formData.address}
              onChange={handleChange}
              rows={3}
              placeholder="Enter complete address"
            />
          </div>

          <div className={styles.modalActions}>
            <button type="button" className={styles.cancelBtn} onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className={styles.saveBtn}>
              {vendor ? 'Update Vendor' : 'Add Vendor'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}