import { useEffect, useState } from 'react';
export default function OpportunitiesPage() {
  const [items, setItems] = useState([]); const [error, setError] = useState('');
  useEffect(() => { fetch('/api/opportunities').then(async (r) => { const data = await r.json(); if (!r.ok) throw new Error(data.error); setItems(data); }).catch((e) => setError(e.message)); }, []);
  return <main><div className="page-heading"><div><h1>Opportunities</h1><p>Review current volunteer opportunities.</p></div><button disabled>Add Opportunity (TODO)</button></div>{error && <p className="error">{error}</p>}<div className="table-wrap"><table><thead><tr><th>Name</th><th>Center</th><th>Start Date</th><th>Status</th><th>Actions</th></tr></thead><tbody>{items.map((item) => <tr key={item.id}><td>{item.name}</td><td>{item.center}</td><td>{item.start_date}</td><td><span className="status">{item.status}</span></td><td><button disabled>Edit</button> <button disabled>Delete</button> <button disabled>Matches</button></td></tr>)}</tbody></table></div></main>;
}
