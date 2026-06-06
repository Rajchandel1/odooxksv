import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { initialData } from '../data/mockData';

const DataContext = createContext(null);

const initialState = {
  vendors: [],
  rfqs: [],
  quotations: [],
  purchaseOrders: [],
  invoices: [],
  activities: [],
  notifications: [],
  isLoading: true,
};

function dataReducer(state, action) {
  switch (action.type) {
    case 'LOAD_DATA':
      return { ...state, ...action.payload, isLoading: false };
    case 'ADD_VENDOR':
      return { ...state, vendors: [...state.vendors, action.payload] };
    case 'UPDATE_VENDOR':
      return { ...state, vendors: state.vendors.map(v => v.id === action.payload.id ? action.payload : v) };
    case 'DELETE_VENDOR':
      return { ...state, vendors: state.vendors.filter(v => v.id !== action.payload) };
    case 'ADD_RFQ':
      return { ...state, rfqs: [...state.rfqs, action.payload] };
    case 'UPDATE_RFQ':
      return { ...state, rfqs: state.rfqs.map(r => r.id === action.payload.id ? action.payload : r) };
    case 'ADD_QUOTATION':
      return { ...state, quotations: [...state.quotations, action.payload] };
    case 'UPDATE_QUOTATION':
      return { ...state, quotations: state.quotations.map(q => q.id === action.payload.id ? action.payload : q) };
    case 'ADD_PO':
      return { ...state, purchaseOrders: [...state.purchaseOrders, action.payload] };
    case 'UPDATE_PO':
      return { ...state, purchaseOrders: state.purchaseOrders.map(po => po.id === action.payload.id ? action.payload : po) };
    case 'ADD_INVOICE':
      return { ...state, invoices: [...state.invoices, action.payload] };
    case 'UPDATE_INVOICE':
      return { ...state, invoices: state.invoices.map(inv => inv.id === action.payload.id ? action.payload : inv) };
    case 'ADD_ACTIVITY':
      return { ...state, activities: [action.payload, ...state.activities] };
    case 'ADD_NOTIFICATION':
      return { ...state, notifications: [action.payload, ...state.notifications] };
    default:
      return state;
  }
}

export function DataProvider({ children }) {
  const [state, dispatch] = useReducer(dataReducer, initialState);

  useEffect(() => {
    const storedData = localStorage.getItem('vendorbridge_data');
    if (storedData) {
      dispatch({ type: 'LOAD_DATA', payload: JSON.parse(storedData) });
    } else {
      localStorage.setItem('vendorbridge_data', JSON.stringify(initialData));
      dispatch({ type: 'LOAD_DATA', payload: initialData });
    }
  }, []);

  useEffect(() => {
    if (!state.isLoading) {
      localStorage.setItem('vendorbridge_data', JSON.stringify(state));
    }
  }, [state]);

  const actions = {
    addVendor: (vendor) => {
      const newVendor = { ...vendor, id: Date.now().toString(), createdAt: new Date().toISOString() };
      dispatch({ type: 'ADD_VENDOR', payload: newVendor });
      dispatch({ type: 'ADD_ACTIVITY', payload: { id: Date.now().toString(), type: 'vendor', action: 'created', entityId: newVendor.id, userId: 'current', timestamp: new Date().toISOString(), details: `New vendor ${vendor.name} registered` } });
      return newVendor;
    },
    updateVendor: (vendor) => {
      dispatch({ type: 'UPDATE_VENDOR', payload: vendor });
    },
    deleteVendor: (id) => {
      dispatch({ type: 'DELETE_VENDOR', payload: id });
    },
    addRFQ: (rfq) => {
      const newRFQ = { ...rfq, id: Date.now().toString(), status: 'draft', createdAt: new Date().toISOString() };
      dispatch({ type: 'ADD_RFQ', payload: newRFQ });
      dispatch({ type: 'ADD_ACTIVITY', payload: { id: Date.now().toString(), type: 'rfq', action: 'created', entityId: newRFQ.id, userId: 'current', timestamp: new Date().toISOString(), details: `RFQ "${rfq.title}" created` } });
      return newRFQ;
    },
    updateRFQ: (rfq) => {
      dispatch({ type: 'UPDATE_RFQ', payload: rfq });
      dispatch({ type: 'ADD_ACTIVITY', payload: { id: Date.now().toString(), type: 'rfq', action: 'updated', entityId: rfq.id, userId: 'current', timestamp: new Date().toISOString(), details: `RFQ "${rfq.title}" updated` } });
    },
    addQuotation: (quotation) => {
      const newQuotation = { ...quotation, id: Date.now().toString(), status: 'submitted', submittedAt: new Date().toISOString() };
      dispatch({ type: 'ADD_QUOTATION', payload: newQuotation });
      dispatch({ type: 'ADD_ACTIVITY', payload: { id: Date.now().toString(), type: 'quotation', action: 'submitted', entityId: newQuotation.id, userId: 'current', timestamp: new Date().toISOString(), details: `Quotation submitted for RFQ` } });
      return newQuotation;
    },
    updateQuotation: (quotation) => {
      dispatch({ type: 'UPDATE_QUOTATION', payload: quotation });
    },
    addPurchaseOrder: (po) => {
      const newPO = { ...po, id: Date.now().toString(), createdAt: new Date().toISOString() };
      dispatch({ type: 'ADD_PO', payload: newPO });
      dispatch({ type: 'ADD_ACTIVITY', payload: { id: Date.now().toString(), type: 'po', action: 'created', entityId: newPO.id, userId: 'current', timestamp: new Date().toISOString(), details: `Purchase Order ${po.poNumber} generated` } });
      return newPO;
    },
    updatePurchaseOrder: (po) => {
      dispatch({ type: 'UPDATE_PO', payload: po });
    },
    addInvoice: (invoice) => {
      const newInvoice = { ...invoice, id: Date.now().toString(), createdAt: new Date().toISOString() };
      dispatch({ type: 'ADD_INVOICE', payload: newInvoice });
      dispatch({ type: 'ADD_ACTIVITY', payload: { id: Date.now().toString(), type: 'invoice', action: 'created', entityId: newInvoice.id, userId: 'current', timestamp: new Date().toISOString(), details: `Invoice ${invoice.invoiceNumber} generated` } });
      return newInvoice;
    },
    updateInvoice: (invoice) => {
      dispatch({ type: 'UPDATE_INVOICE', payload: invoice });
    },
    addNotification: (notification) => {
      const newNotification = { ...notification, id: Date.now().toString(), timestamp: new Date().toISOString(), read: false };
      dispatch({ type: 'ADD_NOTIFICATION', payload: newNotification });
    },
  };

  return (
    <DataContext.Provider value={{ ...state, ...actions }}>
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
}