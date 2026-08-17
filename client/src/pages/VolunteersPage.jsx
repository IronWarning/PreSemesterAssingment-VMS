import { useMemo, useState } from 'react';
import Modal from '../components/Modal.jsx';
import VolunteerForm from '../components/VolunteerForm.jsx';
import { getOpportunitiesForVolunteer, getVolunteers } from '../data/store.js';

const filters = ['Approved/Pending Approval', 'Approved', 'Pending Approval', 'Disapproved', 'Inactive', 'All'];

function formatDate(value) {
  if (!value) return 'Not specified';
  return new Date(`${value}T00:00:00`).toLocaleDateString();
}

export default function VolunteersPage() {
  const [volunteers, setVolunteers] = useState(() => getVolunteers());
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState(filters[0]);
  const [formVolunteer, setFormVolunteer] = useState(undefined);
  const [showForm, setShowForm] = useState(false);
  const [matchVolunteer, setMatchVolunteer] = useState(null);
  const [message, setMessage] = useState('');

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase();
    return volunteers.filter((volunteer) => {
      const matchesSearch = !term || [volunteer.firstName, volunteer.lastName, volunteer.username, volunteer.email]
        .some((value) => value?.toLowerCase().includes(term));
      const matchesStatus = status === 'All'
        || (status === 'Approved/Pending Approval' && ['Approved', 'Pending Approval'].includes(volunteer.approvalStatus))
        || volunteer.approvalStatus === status;
      return matchesSearch && matchesStatus;
    }).sort((a, b) => `${a.lastName} ${a.firstName}`.localeCompare(`${b.lastName} ${b.firstName}`));
  }, [volunteers, search, status]);

  function openAdd() {
    setFormVolunteer(undefined);
    setShowForm(true);
    setMessage('');
  }

  function openEdit(volunteer) {
    setFormVolunteer(volunteer);
    setShowForm(true);
    setMessage('');
  }

  function saved(successMessage) {
    setVolunteers(getVolunteers());
    setShowForm(false);
    setMessage(successMessage);
  }

  const matchedOpportunities = matchVolunteer ? getOpportunitiesForVolunteer(matchVolunteer.id) : [];

  return (
    <main>
      <div className="page-heading">
        <div><h1>Volunteers</h1><p>Search, filter, and manage volunteer profiles.</p></div>
        <button onClick={openAdd}>Add Volunteer</button>
      </div>

      <div className="toolbar" role="search">
        <label className="grow-field">
          <span className="sr-only">Search volunteers</span>
          <input aria-label="Search volunteers" placeholder="Search name, email, or username" value={search} onChange={(event) => setSearch(event.target.value)} />
        </label>
        <label>
          <span className="sr-only">Approval status</span>
          <select aria-label="Approval status" value={status} onChange={(event) => setStatus(event.target.value)}>
            {filters.map((item) => <option key={item}>{item}</option>)}
          </select>
        </label>
        {(search || status !== filters[0]) && <button className="secondary" onClick={() => { setSearch(''); setStatus(filters[0]); }}>Clear</button>}
      </div>

      {message && <p className="success" role="status">{message}</p>}
      <p className="result-count">Showing {filtered.length} of {volunteers.length} volunteers</p>

      {filtered.length === 0 ? (
        <p className="empty">No volunteers matched the search criteria.</p>
      ) : (
        <div className="table-wrap">
          <table>
            <thead><tr><th>Name</th><th>Email</th><th>Approval Status</th><th>Skills/Interests</th><th>Actions</th></tr></thead>
            <tbody>
              {filtered.map((volunteer) => (
                <tr key={volunteer.id}>
                  <td>{volunteer.firstName} {volunteer.lastName}<small className="subtext">@{volunteer.username}</small></td>
                  <td>{volunteer.email}</td>
                  <td><span className={`status status-${volunteer.approvalStatus.toLowerCase().replaceAll(' ', '-')}`}>{volunteer.approvalStatus}</span></td>
                  <td>{volunteer.skillsInterests || '—'}</td>
                  <td className="actions-cell">
                    <button className="small-button" onClick={() => openEdit(volunteer)}>Edit</button>
                    <button className="small-button secondary" onClick={() => setMatchVolunteer(volunteer)}>Matches</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {showForm && <VolunteerForm volunteer={formVolunteer} onClose={() => setShowForm(false)} onSaved={saved} />}

      {matchVolunteer && (
        <Modal title={`Opportunity Matches for ${matchVolunteer.firstName} ${matchVolunteer.lastName}`} onClose={() => setMatchVolunteer(null)}>
          {matchedOpportunities.length === 0 ? (
            <p className="empty compact">No opportunities are currently matched with this volunteer.</p>
          ) : (
            <ul className="match-list">
              {matchedOpportunities.map((opportunity) => (
                <li key={opportunity.id}>
                  <strong>{opportunity.name}</strong>
                  <span>{opportunity.center} · {formatDate(opportunity.startDate)}</span>
                </li>
              ))}
            </ul>
          )}
          <div className="form-actions"><button onClick={() => setMatchVolunteer(null)}>Close</button></div>
        </Modal>
      )}
    </main>
  );
}
