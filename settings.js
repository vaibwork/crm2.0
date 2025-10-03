import { useState } from 'react';
import Layout from '../Layout';
import { useData } from '../DataContext';
import { useRouter } from 'next/router';

/**
 * Settings page exposes the login credentials for editing. Users can
 * update their ID and password here; changes take effect immediately
 * on save. For security the password is not displayed in plain text.
 */
export default function SettingsPage() {
  const data = useData();
  const { credentials, updateCredentials, loggedIn } = data;
  const router = useRouter();
  if (typeof window !== 'undefined' && !loggedIn) {
    router.replace('/');
    return null;
  }
  const [id, setId] = useState(credentials.id);
  const [password, setPassword] = useState(credentials.password);

  const handleSubmit = (e) => {
    e.preventDefault();
    updateCredentials(id, password);
    alert('Credentials updated');
  };

  return (
    <Layout>
      <h1>Settings</h1>
      <div className="card">
        <h3>Change Login Credentials</h3>
        <form onSubmit={handleSubmit}>
          <label htmlFor="id">User ID</label>
          <input name="id" id="id" value={id} onChange={(e) => setId(e.target.value)} required />
          <label htmlFor="pwd">Password</label>
          <input
            name="pwd"
            id="pwd"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button type="submit" className="primary">
            Save
          </button>
        </form>
      </div>
    </Layout>
  );
}