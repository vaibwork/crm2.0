import { useState } from 'react';
import Layout from '../Layout';
import { useData } from '../DataContext';
import { useRouter } from 'next/router';

/**
 * Clients page allows the business to maintain a directory of its
 * customers or leads. Each client record includes the contact
 * person/company name, phone number, GSTIN, postal address and email.
 */
export default function ClientsPage() {
  const data = useData();
  const { clients, addClient, updateClient, removeClient, loggedIn } = data;
  const router = useRouter();
  if (typeof window !== 'undefined' && !loggedIn) {
    router.replace('/');
    return null;
  }
  const [form, setForm] = useState({
    name: '',
    phone: '',
    gst: '',
    address: '',
    email: '',
  });
  const [editId, setEditId] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editId) {
      updateClient(editId, form);
      setEditId(null);
    } else {
      addClient(form);
    }
    setForm({ name: '', phone: '', gst: '', address: '', email: '' });
  };

  const startEdit = (c) => {
    setEditId(c.id);
    setForm({ name: c.name || '', phone: c.phone || '', gst: c.gst || '', address: c.address || '', email: c.email || '' });
  };
  const cancelEdit = () => {
    setEditId(null);
    setForm({ name: '', phone: '', gst: '', address: '', email: '' });
  };

  return (
    <Layout>
      <h1>Clients</h1>
      <div className="card">
        <h3>{editId ? 'Edit Client' : 'Add Client'}</h3>
        <form onSubmit={handleSubmit}>
          <label htmlFor="name">Name / Company</label>
          <input name="name" id="name" value={form.name} onChange={handleChange} required />
          <label htmlFor="phone">Phone</label>
          <input name="phone" id="phone" value={form.phone} onChange={handleChange} />
          <label htmlFor="gst">GSTIN</label>
          <input name="gst" id="gst" value={form.gst} onChange={handleChange} />
          <label htmlFor="address">Address</label>
          <textarea name="address" id="address" value={form.address} onChange={handleChange} rows={2} />
          <label htmlFor="email">Email</label>
          <input name="email" id="email" type="email" value={form.email} onChange={handleChange} />
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <button type="submit" className="primary">
              {editId ? 'Update' : 'Add'}
            </button>
            {editId && (
              <button type="button" className="secondary" onClick={cancelEdit}>
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>
      <div className="card">
        <h3>Client List</h3>
        {clients.length === 0 ? (
          <p>No clients added</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Phone</th>
                <th>GSTIN</th>
                <th>Address</th>
                <th>Email</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {clients.map((c) => (
                <tr key={c.id}>
                  <td>{c.name}</td>
                  <td>{c.phone}</td>
                  <td>{c.gst}</td>
                  <td>{c.address}</td>
                  <td>{c.email}</td>
                  <td>
                    <button className="secondary" onClick={() => startEdit(c)}>
                      Edit
                    </button>{' '}
                    <button className="danger" onClick={() => removeClient(c.id)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </Layout>
  );
}