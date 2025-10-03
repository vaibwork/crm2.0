import React, { createContext, useContext, useEffect, useState } from 'react';

// Create a context to hold all data and operations. The app stores its state
// in localStorage so that user data persists between reloads without a
// backend. If localStorage is empty on first load the provider
// initialises sensible defaults such as the default login credentials
// (123456/123456) and empty lists for services, vendors, clients, etc.

const DataContext = createContext();

// Utility: parse JSON from localStorage safely
function safeParse(item) {
  try {
    return JSON.parse(item);
  } catch (e) {
    return null;
  }
}

export function DataProvider({ children }) {
  // Application state. Each piece of state corresponds to one module of
  // functionality. Data is loaded from localStorage on mount and saved back
  // whenever it changes via a side effect.
  const [credentials, setCredentials] = useState({ id: '123456', password: '123456' });
  const [loggedIn, setLoggedIn] = useState(false);
  const [services, setServices] = useState([]);
  const [vendors, setVendors] = useState([]);
  const [clients, setClients] = useState([]);
  const [meetings, setMeetings] = useState([]);
  const [companyProfile, setCompanyProfile] = useState({
    name: '',
    hsn: '',
    gst: '',
    bankDetails: '',
    upi: '',
    logo: null, // base64 string
    address: '',
    notes: '',
    terms: '',
    phone: '',
    email: '',
    signature: null, // base64 string
  });
  const [quotations, setQuotations] = useState([]);
  const [invoices, setInvoices] = useState([]);
  const [quoteCounter, setQuoteCounter] = useState(1);
  const [invoiceCounter, setInvoiceCounter] = useState(1);

  // On mount load saved data from localStorage
  useEffect(() => {
    const stored = safeParse(localStorage.getItem('vaibwork_data'));
    if (stored) {
      setCredentials(stored.credentials || { id: '123456', password: '123456' });
      setServices(stored.services || []);
      setVendors(stored.vendors || []);
      setClients(stored.clients || []);
      setMeetings(stored.meetings || []);
      setCompanyProfile(stored.companyProfile || companyProfile);
      setQuotations(stored.quotations || []);
      setInvoices(stored.invoices || []);
      setQuoteCounter(stored.quoteCounter || 1);
      setInvoiceCounter(stored.invoiceCounter || 1);
    }
    // Persist login state across reloads within a session. Use sessionStorage so
    // the user is logged out when the browser closes.
    const logged = sessionStorage.getItem('vaibwork_logged');
    if (logged === 'true') setLoggedIn(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Persist state to localStorage whenever relevant parts change
  useEffect(() => {
    const data = {
      credentials,
      services,
      vendors,
      clients,
      meetings,
      companyProfile,
      quotations,
      invoices,
      quoteCounter,
      invoiceCounter,
    };
    localStorage.setItem('vaibwork_data', JSON.stringify(data));
  }, [credentials, services, vendors, clients, meetings, companyProfile, quotations, invoices, quoteCounter, invoiceCounter]);

  // Login function verifies credentials and sets loggedIn true when matched
  const login = (id, password) => {
    if (id === credentials.id && password === credentials.password) {
      setLoggedIn(true);
      sessionStorage.setItem('vaibwork_logged', 'true');
      return true;
    }
    return false;
  };

  // Logout resets loggedIn state and sessionStorage flag
  const logout = () => {
    setLoggedIn(false);
    sessionStorage.removeItem('vaibwork_logged');
  };

  // Change credentials
  const updateCredentials = (id, password) => {
    setCredentials({ id, password });
  };

  // Utility to generate incremental quote/invoice numbers
  const generateQuoteNumber = () => {
    const num = String(quoteCounter).padStart(6, '0');
    setQuoteCounter((prev) => prev + 1);
    return `QT-${num}`;
  };

  const generateInvoiceNumber = () => {
    const num = String(invoiceCounter).padStart(6, '0');
    setInvoiceCounter((prev) => prev + 1);
    return `INV-${num}`;
  };

  // CRUD operations for each dataset

  // Services
  const addService = (service) => {
    setServices((prev) => [...prev, { ...service, id: Date.now().toString() }]);
  };
  const updateService = (id, data) => {
    setServices((prev) => prev.map((s) => (s.id === id ? { ...s, ...data } : s)));
  };
  const removeService = (id) => {
    setServices((prev) => prev.filter((s) => s.id !== id));
  };

  // Vendors
  const addVendor = (vendor) => {
    setVendors((prev) => [...prev, { ...vendor, id: Date.now().toString() }]);
  };
  const updateVendor = (id, data) => {
    setVendors((prev) => prev.map((v) => (v.id === id ? { ...v, ...data } : v)));
  };
  const removeVendor = (id) => {
    setVendors((prev) => prev.filter((v) => v.id !== id));
  };

  // Clients
  const addClient = (client) => {
    setClients((prev) => [...prev, { ...client, id: Date.now().toString() }]);
  };
  const updateClient = (id, data) => {
    setClients((prev) => prev.map((c) => (c.id === id ? { ...c, ...data } : c)));
  };
  const removeClient = (id) => {
    setClients((prev) => prev.filter((c) => c.id !== id));
  };

  // Meetings
  const addMeeting = (meeting) => {
    setMeetings((prev) => [...prev, { ...meeting, id: Date.now().toString() }]);
  };
  const updateMeeting = (id, data) => {
    setMeetings((prev) => prev.map((m) => (m.id === id ? { ...m, ...data } : m)));
  };
  const removeMeeting = (id) => {
    setMeetings((prev) => prev.filter((m) => m.id !== id));
  };

  // Company profile
  const saveCompanyProfile = (data) => {
    setCompanyProfile((prev) => ({ ...prev, ...data }));
  };

  // Quotations
  const addQuotation = (quotation) => {
    setQuotations((prev) => [...prev, { ...quotation, id: Date.now().toString() }]);
  };
  const updateQuotation = (id, data) => {
    setQuotations((prev) => prev.map((q) => (q.id === id ? { ...q, ...data } : q)));
  };
  const removeQuotation = (id) => {
    setQuotations((prev) => prev.filter((q) => q.id !== id));
  };

  // Invoices
  const addInvoice = (invoice) => {
    setInvoices((prev) => [...prev, { ...invoice, id: Date.now().toString() }]);
  };
  const updateInvoice = (id, data) => {
    setInvoices((prev) => prev.map((inv) => (inv.id === id ? { ...inv, ...data } : inv)));
  };
  const removeInvoice = (id) => {
    setInvoices((prev) => prev.filter((inv) => inv.id !== id));
  };

  const value = {
    credentials,
    loggedIn,
    services,
    vendors,
    clients,
    meetings,
    companyProfile,
    quotations,
    invoices,
    quoteCounter,
    invoiceCounter,
    login,
    logout,
    updateCredentials,
    addService,
    updateService,
    removeService,
    addVendor,
    updateVendor,
    removeVendor,
    addClient,
    updateClient,
    removeClient,
    addMeeting,
    updateMeeting,
    removeMeeting,
    saveCompanyProfile,
    addQuotation,
    updateQuotation,
    removeQuotation,
    addInvoice,
    updateInvoice,
    removeInvoice,
    generateQuoteNumber,
    generateInvoiceNumber,
  };

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
}

export const useData = () => useContext(DataContext);