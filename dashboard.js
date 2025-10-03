import Layout from '../Layout';
import { useData } from '../DataContext';
import { format } from 'date-fns';
import { useRouter } from 'next/router';

/**
 * Dashboard summarises the key metrics of the application: number of clients
 * (leads), number of services sold (invoices), upcoming meetings and
 * outstanding payments. It uses small cards for each metric and a table
 * listing the next few meetings. All calculations derive from context
 * data.
 */
export default function Dashboard() {
  const data = useData();
  const { clients, invoices, meetings } = data;
  const { loggedIn } = data;
  const router = useRouter();
  if (typeof window !== 'undefined' && !loggedIn) {
    router.replace('/');
    return null;
  }


  // Compute total sales (sum of invoice totals)
  const totalSales = invoices.reduce((acc, inv) => acc + (inv.total || 0), 0);
  // Compute outstanding payments: sum of invoice total where paid < total
  const paymentsDue = invoices.reduce((acc, inv) => {
    const paid = inv.paid || 0;
    const due = (inv.total || 0) - paid;
    return acc + (due > 0 ? due : 0);
  }, 0);
  // Upcoming meetings (future meetings sorted by date)
  const upcomingMeetings = meetings
    .filter((m) => new Date(m.dateTime) >= new Date())
    .sort((a, b) => new Date(a.dateTime) - new Date(b.dateTime))
    .slice(0, 5);

  return (
    <Layout>
      <h1>Dashboard</h1>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
        <div className="card" style={{ flex: '1 1 220px' }}>
          <h3>Clients</h3>
          <p style={{ fontSize: '1.5rem', fontWeight: 600 }}>{clients.length}</p>
        </div>
        <div className="card" style={{ flex: '1 1 220px' }}>
          <h3>Total Sales</h3>
          <p style={{ fontSize: '1.5rem', fontWeight: 600 }}>
            ₹{totalSales.toLocaleString(undefined, { maximumFractionDigits: 2 })}
          </p>
        </div>
        <div className="card" style={{ flex: '1 1 220px' }}>
          <h3>Payments Due</h3>
          <p style={{ fontSize: '1.5rem', fontWeight: 600, color: 'var(--danger)' }}>
            ₹{paymentsDue.toLocaleString(undefined, { maximumFractionDigits: 2 })}
          </p>
        </div>
        <div className="card" style={{ flex: '1 1 220px' }}>
          <h3>Upcoming Meetings</h3>
          <p style={{ fontSize: '1.5rem', fontWeight: 600 }}>{upcomingMeetings.length}</p>
        </div>
      </div>
      <div className="card">
        <h3>Next Meetings</h3>
        {upcomingMeetings.length === 0 ? (
          <p>No upcoming meetings</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Client</th>
                <th>Date &amp; Time</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {upcomingMeetings.map((m) => {
                const client = clients.find((c) => c.id === m.clientId);
                return (
                  <tr key={m.id}>
                    <td>{client ? client.name : 'Unknown'}</td>
                    <td>{format(new Date(m.dateTime), 'dd/MM/yyyy HH:mm')}</td>
                    <td>{m.status}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>
    </Layout>
  );
}