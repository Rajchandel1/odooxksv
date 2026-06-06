export const initialData = {
  vendors: [
    { id: '1', name: 'TechSupply Pro', email: 'contact@techsupplypro.com', phone: '+91 98765 43210', gstNumber: '27AABCU9603R1ZM', category: 'Electronics', address: '42, Industrial Area, Sector 5, Mumbai, Maharashtra 400001', status: 'active', rating: 4.5, createdAt: '2024-01-15T10:30:00Z' },
    { id: '2', name: 'Global Office Solutions', email: 'sales@globaloffice.in', phone: '+91 87654 32109', gstNumber: '19AABCU9603R2ZN', category: 'Office Supplies', address: '15, MG Road, Bangalore, Karnataka 560001', status: 'active', rating: 4.2, createdAt: '2024-02-20T14:45:00Z' },
    { id: '3', name: 'Premium Steel Works', email: 'orders@premiumsteel.com', phone: '+91 76543 21098', gstNumber: '22AABCU9603R3ZP', category: 'Raw Materials', address: '88, Industrial Estate, Chennai, Tamil Nadu 600001', status: 'active', rating: 4.8, createdAt: '2024-03-10T09:15:00Z' },
    { id: '4', name: 'LogiTrans Logistics', email: 'dispatch@logitrans.co', phone: '+91 65432 10987', gstNumber: '29AABCU9603R4ZQ', category: 'Services', address: '5, Warehouse District, Hyderabad, Telangana 500001', status: 'active', rating: 4.0, createdAt: '2024-04-05T11:00:00Z' },
    { id: '5', name: 'ElectroComponents Ltd', email: 'b2b@electrocomp.in', phone: '+91 54321 09876', gstNumber: '09AABCU9603R5ZR', category: 'Electronics', address: '120, Electronic City, Gurugram, Haryana 122001', status: 'inactive', rating: 3.5, createdAt: '2024-01-28T16:20:00Z' },
    { id: '6', name: 'PackMaster Industries', email: 'sales@packmaster.com', phone: '+91 98765 12345', gstNumber: '20AABCU9603R6ZS', category: 'Packaging', address: '67, Industrial Zone, Pune, Maharashtra 411001', status: 'active', rating: 4.3, createdAt: '2024-05-12T08:45:00Z' },
  ],
  rfqs: [
    { id: '1', title: 'Office Laptop Procurement Q1 2024', description: 'Requirement for 50 high-performance laptops for new joiners', category: 'Electronics', deadline: '2024-06-15T23:59:59Z', status: 'open', createdBy: '2', assignedVendors: ['1', '5'], items: [{ name: 'High-Performance Laptop', quantity: 50, specifications: '16GB RAM, 512GB SSD, Intel i7' }, { name: 'Laptop Bag', quantity: 50, specifications: 'Water-resistant, 15.6 inch' }], createdAt: '2024-05-20T10:00:00Z' },
    { id: '2', title: 'Annual Office Supplies Contract', description: 'Quarterly supply of standard office supplies', category: 'Office Supplies', deadline: '2024-06-20T23:59:59Z', status: 'open', createdBy: '2', assignedVendors: ['2'], items: [{ name: 'A4 Paper Ream', quantity: 500, specifications: '75 GSM, White' }, { name: 'Ballpoint Pens (Box of 50)', quantity: 100, specifications: 'Blue ink' }, { name: 'Stapler', quantity: 30, specifications: 'Heavy duty' }], createdAt: '2024-05-22T14:30:00Z' },
    { id: '3', title: 'Steel Fabrication Components', description: 'Custom steel components for manufacturing unit expansion', category: 'Raw Materials', deadline: '2024-06-10T23:59:59Z', status: 'closed', createdBy: '2', assignedVendors: ['3'], items: [{ name: 'Steel Plates (10mm)', quantity: 200, specifications: '304 Grade, 4x8 ft sheets' }, { name: 'Steel Beams', quantity: 50, specifications: 'I-beam, 6 meter length' }], createdAt: '2024-04-15T09:00:00Z' },
    { id: '4', title: 'Packaging Material Supply', description: 'Monthly supply of packaging materials for finished goods', category: 'Packaging', deadline: '2024-06-25T23:59:59Z', status: 'open', createdBy: '2', assignedVendors: ['6'], items: [{ name: 'Corrugated Boxes (Large)', quantity: 1000, specifications: 'Double wall, 18x12x10 inches' }, { name: 'Bubble Wrap Roll', quantity: 100, specifications: '12mm bubbles, 500m roll' }], createdAt: '2024-05-28T11:15:00Z' },
  ],
  quotations: [
    { id: '1', rfqId: '1', vendorId: '1', totalAmount: 3250000, deliveryDate: '2024-06-30T00:00:00Z', validUntil: '2024-07-15T00:00:00Z', status: 'under_review', items: [{ name: 'High-Performance Laptop', quantity: 50, unitPrice: 58000 }, { name: 'Laptop Bag', quantity: 50, unitPrice: 700 }], notes: 'Delivery within 30 days of order confirmation. Includes 2-year warranty.', submittedAt: '2024-05-25T16:30:00Z' },
    { id: '2', rfqId: '1', vendorId: '5', totalAmount: 3100000, deliveryDate: '2024-07-05T00:00:00Z', validUntil: '2024-07-20T00:00:00Z', status: 'submitted', items: [{ name: 'High-Performance Laptop', quantity: 50, unitPrice: 56000 }, { name: 'Laptop Bag', quantity: 50, unitPrice: 600 }], notes: 'Extended warranty available at additional cost. Bulk discount applied.', submittedAt: '2024-05-27T10:15:00Z' },
    { id: '3', rfqId: '2', vendorId: '2', totalAmount: 187500, deliveryDate: '2024-06-28T00:00:00Z', validUntil: '2024-07-28T00:00:00Z', status: 'accepted', items: [{ name: 'A4 Paper Ream', quantity: 500, unitPrice: 280 }, { name: 'Ballpoint Pens (Box of 50)', quantity: 100, unitPrice: 450 }, { name: 'Stapler', quantity: 30, unitPrice: 550 }], notes: 'Monthly delivery schedule. Volume discount applied.', submittedAt: '2024-05-24T09:45:00Z' },
    { id: '4', rfqId: '3', vendorId: '3', totalAmount: 1850000, deliveryDate: '2024-05-20T00:00:00Z', validUntil: '2024-06-20T00:00:00Z', status: 'accepted', items: [{ name: 'Steel Plates (10mm)', quantity: 200, unitPrice: 7500 }, { name: 'Steel Beams', quantity: 50, unitPrice: 7000 }], notes: 'Quality certification provided. Loading and transport included.', submittedAt: '2024-04-20T14:00:00Z' },
  ],
  purchaseOrders: [
    { id: '1', poNumber: 'PO-2024-0001', quotationId: '4', vendorId: '3', totalAmount: 1850000, status: 'fulfilled', createdAt: '2024-04-25T10:00:00Z' },
    { id: '2', poNumber: 'PO-2024-0002', quotationId: '3', vendorId: '2', totalAmount: 187500, status: 'sent', createdAt: '2024-05-26T14:30:00Z' },
    { id: '3', poNumber: 'PO-2024-0003', rfqId: '3', vendorId: '3', totalAmount: 950000, status: 'created', createdAt: '2024-06-01T09:00:00Z' },
  ],
  invoices: [
    { id: '1', invoiceNumber: 'INV-2024-0001', poId: '1', vendorId: '3', amount: 1850000, taxAmount: 333000, totalAmount: 2183000, status: 'paid', dueDate: '2024-05-25T00:00:00Z', createdAt: '2024-04-28T10:00:00Z' },
    { id: '2', invoiceNumber: 'INV-2024-0002', poId: '2', vendorId: '2', amount: 187500, taxAmount: 33750, totalAmount: 221250, status: 'sent', dueDate: '2024-06-26T00:00:00Z', createdAt: '2024-05-28T14:30:00Z' },
    { id: '3', invoiceNumber: 'INV-2024-0003', poId: '3', vendorId: '3', amount: 950000, taxAmount: 171000, totalAmount: 1121000, status: 'draft', dueDate: '2024-07-01T00:00:00Z', createdAt: '2024-06-02T09:00:00Z' },
  ],
  activities: [
    { id: '1', type: 'invoice', action: 'created', entityId: '3', userId: '2', timestamp: '2024-06-02T09:00:00Z', details: 'Invoice INV-2024-0003 generated from PO-2024-0003' },
    { id: '2', type: 'po', action: 'created', entityId: '3', userId: '2', timestamp: '2024-06-01T09:00:00Z', details: 'Purchase Order PO-2024-0003 created for Premium Steel Works' },
    { id: '3', type: 'quotation', action: 'submitted', entityId: '2', userId: '5', timestamp: '2024-05-27T10:15:00Z', details: 'ElectroComponents Ltd submitted quotation for Office Laptop Procurement' },
    { id: '4', type: 'invoice', action: 'sent', entityId: '2', userId: '2', timestamp: '2024-05-28T15:00:00Z', details: 'Invoice INV-2024-0002 sent to Global Office Solutions' },
    { id: '5', type: 'po', action: 'created', entityId: '2', userId: '2', timestamp: '2024-05-26T14:30:00Z', details: 'Purchase Order PO-2024-0002 created for Global Office Solutions' },
    { id: '6', type: 'quotation', action: 'submitted', entityId: '1', userId: '1', timestamp: '2024-05-25T16:30:00Z', details: 'TechSupply Pro submitted quotation for Office Laptop Procurement' },
    { id: '7', type: 'rfq', action: 'created', entityId: '4', userId: '2', timestamp: '2024-05-28T11:15:00Z', details: 'RFQ "Packaging Material Supply" created and sent to PackMaster Industries' },
    { id: '8', type: 'approval', action: 'approved', entityId: '3', userId: '4', timestamp: '2024-05-26T10:00:00Z', details: 'RFQ "Annual Office Supplies Contract" quotation approved' },
  ],
  notifications: [
    { id: '1', type: 'rfq', title: 'New Quotation Received', message: 'TechSupply Pro submitted a quotation for Office Laptop Procurement', read: false, timestamp: '2024-05-25T16:30:00Z', link: '/rfqs/1/compare' },
    { id: '2', type: 'approval', title: 'Approval Required', message: 'Quotation for Annual Office Supplies Contract needs your review', read: false, timestamp: '2024-05-24T12:00:00Z', link: '/approvals' },
    { id: '3', type: 'invoice', title: 'Invoice Due Soon', message: 'Invoice INV-2024-0002 due in 28 days', read: true, timestamp: '2024-05-28T09:00:00Z', link: '/invoices/2' },
  ],
};