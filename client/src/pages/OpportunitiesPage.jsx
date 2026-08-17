import { useMemo, useState } from 'react';
import Modal from '../components/Modal.jsx';
import OpportunityForm from '../components/OpportunityForm.jsx';
import { deleteOpportunity, getOpportunities, getVolunteersForOpportunity } from '../data/store.js';

function formatDate(value) {
  if (!value) return 'Not specified';
  return new Date(`${value}T00:00:00`).toLocaleDateString();
}

function isWithinLast60Days(value) {
  const created = new Date(`${value}T00:00:00`);
  const cutoff = new Date();
  cutoff.setHours(0, 0, 0, 0);
  cutoff.setDate(cutoff.getDate() - 60);
  return created >= cutoff;
}

export default function OpportunitiesPage() {
  const [opportunities, setOpportunities] = useState(() => getOpportunities());
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('recent');
  const [center, setCenter] = useState('');
  const [formOpportunity, setFormOpportunity] = useState(undefined);
  const [showForm, setShowForm] = useState(false);
  const [matchOpportunity, setMatchOpportunity] = useState(null);
  const [message, setMessage] = useState('');

  const centers = useMemo(() => [...new Set(opportunities.map((item) => item.center).filter(Boolean))].sort(), [opportunities]);

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase();
    return opportunities.filter((opportunity) => {
      const matchesSearch = !term || [opportunity.name, opportunity.description, opportunity.center, opportunity.location, opportunity.skillsNeeded]
        .some((value) => value?.toLowerCase().includes(term));
      const matchesFilter = filter === 'all'
        || (filter === 'recent' && isWithinLast60Days(opportunity.createdAt))
        || (filter === 'center' && (!center || opportunity.center === center));
      return matchesSearch && matchesFilter;
    }).sort((a, b) => a.startDate.localeCompare(b.startDate) || a.name.localeCompare(b.name));
  }, [opportunities, search, filter, center]);

  function openAdd() {
    setFormOpportunity(undefined);
    setShowForm(true);
    setMessage('');
  }

  function openEdit(opportunity) {
    setFormOpportunity(opportunity);
    setShowForm(true);
    setMessage('');
  }

  function saved(successMessage) {
    setOpportunities(getOpportunities());
    setShowForm(false);
    setMessage(successMessage);
  }

  function remove(opportunity) {
    if (!window.confirm(`Delete “${opportunity.name}”? This cannot be undone.`)) return;
    deleteOpportunity(opportunity.id);
    setOpportunities(getOpportunities());
    setMessage('Opportunity deleted.');
  }

  function clearFilters() {
    setSearch('');
    setFilter('recent');
    setCenter('');
  }

  const matchedVolunteers = matchOpportunity ? getVolunteersForOpportunity(matchOpportunity.id) : [];

  return (
    <main>
      <div className="page-heading">
        <div><h1>Opportunities</h1><p>Search, filter, and manage volunteer opportunities.</p></div>
        <button onClick={openAdd}>Add Opportunity</button>
      </div>

      <div className="toolbar" role="search">
        <label className="grow-field">
          <span className="sr-only">Search opportunities</span>
          <input aria-label="Search opportunities" placeholder="Search name or keyword" value={search} onChange={(event) => setSearch(event.target.value)} />
        </label>
        <label>
          <span className="sr-only">Opportunity filter</span>
          <select aria-label="Opportunity filter" value={filter} onChange={(event) => { setFilter(event.target.value); if (event.target.value !== 'center') setCenter(''); }}>
            <option value="recent">Most Recent (60 days)</option>
            <option value="center">By Center</option>
            <option value="all">All</option>
          </select>
        </label>
        {filter === 'center' && (
          <label>
            <span className="sr-only">Center</span>
            <select aria-label="Center" value={center} onChange={(event) => setCenter(event.target.value)}>
              <option value="">All Centers</option>
              {centers.map((item) => <option key={item}>{item}</option>)}
            </select>
          </label>
        )}
        {(search || filter !== 'recent' || center) && <button className="secondary" onClick={clearFilters}>Clear</button>}
      </div>

      {message && <p className="success" role="status">{message}</p>}
      <p className="result-count">Showing {filtered.length} of {opportunities.length} opportunities</p>

      {filtered.length === 0 ? (
        <p className="empty">No opportunities matched the search criteria.</p>
      ) : (
        <div className="table-wrap">
          <table>
            <thead><tr><th>Name</th><th>Center</th><th>Start Date</th><th>Status</th><th>Actions</th></tr></thead>
            <tbody>
              {filtered.map((opportunity) => (
                <tr key={opportunity.id}>
                  <td>{opportunity.name}<small className="subtext">{opportunity.location || 'Location not specified'}</small></td>
                  <td>{opportunity.center}</td>
                  <td>{formatDate(opportunity.startDate)}</td>
                  <td><span className={`status status-${opportunity.status.toLowerCase()}`}>{opportunity.status}</span></td>
                  <td className="actions-cell">
                    <button className="small-button" onClick={() => openEdit(opportunity)}>Edit</button>
                    <button className="small-button danger" onClick={() => remove(opportunity)}>Delete</button>
                    <button className="small-button secondary" onClick={() => setMatchOpportunity(opportunity)}>Matches</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {showForm && <OpportunityForm opportunity={formOpportunity} onClose={() => setShowForm(false)} onSaved={saved} />}

      {matchOpportunity && (
        <Modal title={`Volunteer Matches for ${matchOpportunity.name}`} onClose={() => setMatchOpportunity(null)}>
          {matchedVolunteers.length === 0 ? (
            <p className="empty compact">No volunteers are currently matched with this opportunity.</p>
          ) : (
            <ul className="match-list">
              {matchedVolunteers.map((volunteer) => (
                <li key={volunteer.id}>
                  <strong>{volunteer.firstName} {volunteer.lastName}</strong>
                  <span>{volunteer.email} · {volunteer.approvalStatus}</span>
                </li>
              ))}
            </ul>
          )}
          <div className="form-actions"><button onClick={() => setMatchOpportunity(null)}>Close</button></div>
        </Modal>
      )}
    </main>
  );
}
