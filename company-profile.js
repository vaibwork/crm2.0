import { useState } from 'react';
import Layout from '../Layout';
import { useData } from '../DataContext';
import { useRouter } from 'next/router';

/**
 * Company profile page stores the core details of the business including
 * its legal information (HSN/SAC, GSTIN), contact details, bank and UPI
 * information, corporate logo and authorised signature. These values
 * populate the quotation and invoice PDFs automatically. Users can
 * update the profile at any time.
 */
export default function CompanyProfilePage() {
  const data = useData();
  const { companyProfile, saveCompanyProfile, loggedIn } = data;
  const router = useRouter();
  if (typeof window !== 'undefined' && !loggedIn) {
    router.replace('/');
    return null;
  }
  const [form, setForm] = useState({ ...companyProfile });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    const { name, files } = e.target;
    const file = files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const dataUrl = ev.target.result;
      setForm((prev) => ({ ...prev, [name]: dataUrl }));
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    saveCompanyProfile(form);
    alert('Company profile saved');
  };

  return (
    <Layout>
      <h1>Company Profile</h1>
      <div className="card">
        <form onSubmit={handleSubmit}>
          <label htmlFor="name">Company Name</label>
          <input name="name" id="name" value={form.name} onChange={handleChange} />
          <label htmlFor="hsn">HSN/SAC</label>
          <input name="hsn" id="hsn" value={form.hsn} onChange={handleChange} />
          <label htmlFor="gst">GSTIN</label>
          <input name="gst" id="gst" value={form.gst} onChange={handleChange} />
          <label htmlFor="bankDetails">Bank Details</label>
          <textarea name="bankDetails" id="bankDetails" value={form.bankDetails} onChange={handleChange} rows={2} />
          <label htmlFor="upi">UPI ID</label>
          <input name="upi" id="upi" value={form.upi} onChange={handleChange} />
          <label htmlFor="address">Address</label>
          <textarea name="address" id="address" value={form.address} onChange={handleChange} rows={2} />
          <label htmlFor="phone">Phone</label>
          <input name="phone" id="phone" value={form.phone} onChange={handleChange} />
          <label htmlFor="email">Email</label>
          <input name="email" id="email" type="email" value={form.email} onChange={handleChange} />
          <label htmlFor="notes">Notes (displayed on quotes/invoices)</label>
          <textarea name="notes" id="notes" value={form.notes} onChange={handleChange} rows={3} />
          <label htmlFor="terms">Terms &amp; Conditions</label>
          <textarea name="terms" id="terms" value={form.terms} onChange={handleChange} rows={3} />
          <label htmlFor="logo">Logo</label>
          <input name="logo" id="logo" type="file" accept="image/*" onChange={handleFileChange} />
          {form.logo && (
            <img src={form.logo} alt="Logo preview" style={{ maxWidth: '150px', marginBottom: '0.5rem' }} />
          )}
          <label htmlFor="signature">Authorized Signature</label>
          <input
            name="signature"
            id="signature"
            type="file"
            accept="image/*"
            onChange={handleFileChange}
          />
          {form.signature && (
            <img src={form.signature} alt="Signature preview" style={{ maxWidth: '150px', marginBottom: '0.5rem' }} />
          )}
          <button type="submit" className="primary">
            Save Profile
          </button>
        </form>
      </div>
    </Layout>
  );
}