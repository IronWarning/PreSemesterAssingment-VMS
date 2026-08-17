import { useState } from 'react';
import Modal from './Modal.jsx';
import { opportunityStatuses, saveOpportunity } from '../data/store.js';

const blankOpportunity = {
  name: '', description: '', center: '', location: '', startDate: '', endDate: '',
  skillsNeeded: '', volunteersNeeded: 1, status: 'Open'
};

function Field({ label, name, value, error, onChange, type = 'text', required = false, min }) {
  return (
    <label className="field">
      <span>{label}{required && <span aria-hidden="true"> *</span>}</span>
      <input type={type} name={name} value={value} onChange={onChange} min={min} aria-invalid={Boolean(error)} required={required} />
      {error && <small className="field-error">{error}</small>}
    </label>
  );
}

export default function OpportunityForm({ opportunity, onClose, onSaved }) {
  const editing = Boolean(opportunity);
  const [form, setForm] = useState(editing ? { ...blankOpportunity, ...opportunity } : blankOpportunity);
  const [errors, setErrors] = useState({});

  function update(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: '' }));
  }

  function submit(event) {
    event.preventDefault();
    const result = saveOpportunity(form, opportunity?.id);
    if (result.errors) return setErrors(result.errors);
    onSaved(editing ? 'Opportunity updated.' : 'Opportunity added.');
  }

  return (
    <Modal title={editing ? `Edit ${opportunity.name}` : 'Add New Opportunity'} onClose={onClose} wide>
      <form onSubmit={submit}>
        {errors.form && <p className="error" role="alert">{errors.form}</p>}
        <p className="required-note">Fields marked * are required.</p>
        <div className="form-grid">
          <Field label="Name" name="name" value={form.name} error={errors.name} onChange={update} required />
          <Field label="Center" name="center" value={form.center} error={errors.center} onChange={update} required />
          <Field label="Location" name="location" value={form.location} onChange={update} />
          <Field label="Skills Needed" name="skillsNeeded" value={form.skillsNeeded} onChange={update} />
          <Field label="Start Date" name="startDate" type="date" value={form.startDate} error={errors.startDate} onChange={update} required />
          <Field label="End Date" name="endDate" type="date" value={form.endDate} error={errors.endDate} onChange={update} required />
          <Field label="Volunteers Needed" name="volunteersNeeded" type="number" min="1" value={form.volunteersNeeded} error={errors.volunteersNeeded} onChange={update} required />
          <label className="field">
            <span>Status *</span>
            <select name="status" value={form.status} onChange={update}>
              {opportunityStatuses.map((status) => <option key={status}>{status}</option>)}
            </select>
            {errors.status && <small className="field-error">{errors.status}</small>}
          </label>
          <label className="field full-width">
            <span>Description</span>
            <textarea name="description" rows="4" value={form.description} onChange={update} />
          </label>
        </div>
        <div className="form-actions">
          <button type="button" className="secondary" onClick={onClose}>Cancel</button>
          <button type="submit">{editing ? 'Save Changes' : 'Add Opportunity'}</button>
        </div>
      </form>
    </Modal>
  );
}
