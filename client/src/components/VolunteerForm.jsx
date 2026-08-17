import { useState } from 'react';
import Modal from './Modal.jsx';
import { approvalStatuses, saveVolunteer } from '../data/store.js';

const blankVolunteer = {
  firstName: '', lastName: '', username: '', password: '', preferredCenters: '', skillsInterests: '',
  availabilityTimes: '', address: '', homePhone: '', workPhone: '', cellPhone: '', email: '',
  educationalBackground: '', currentLicenses: '', emergencyContactName: '', emergencyContactHomePhone: '',
  emergencyContactWorkPhone: '', emergencyContactEmail: '', emergencyContactAddress: '',
  driversLicenseCopyOnFile: false, socialSecurityCardCopyOnFile: false, approvalStatus: 'Pending Approval'
};

function Field({ label, name, value, error, onChange, type = 'text', required = false }) {
  return (
    <label className="field">
      <span>{label}{required && <span aria-hidden="true"> *</span>}</span>
      <input type={type} name={name} value={value} onChange={onChange} aria-invalid={Boolean(error)} required={required} />
      {error && <small className="field-error">{error}</small>}
    </label>
  );
}

export default function VolunteerForm({ volunteer, onClose, onSaved }) {
  const editing = Boolean(volunteer);
  const [form, setForm] = useState(editing ? { ...blankVolunteer, ...volunteer, password: '' } : blankVolunteer);
  const [errors, setErrors] = useState({});

  function update(event) {
    const { name, value, type, checked } = event.target;
    setForm((current) => ({ ...current, [name]: type === 'checkbox' ? checked : value }));
    setErrors((current) => ({ ...current, [name]: '' }));
  }

  function submit(event) {
    event.preventDefault();
    const result = saveVolunteer(form, volunteer?.id);
    if (result.errors) return setErrors(result.errors);
    onSaved(editing ? 'Volunteer updated.' : 'Volunteer added.');
  }

  return (
    <Modal title={editing ? `Edit ${volunteer.firstName} ${volunteer.lastName}` : 'Add New Volunteer'} onClose={onClose} wide>
      <form onSubmit={submit}>
        {errors.form && <p className="error" role="alert">{errors.form}</p>}
        <p className="required-note">Fields marked * are required.</p>

        <fieldset>
          <legend>Account and status</legend>
          <div className="form-grid">
            <Field label="First Name" name="firstName" value={form.firstName} error={errors.firstName} onChange={update} required />
            <Field label="Last Name" name="lastName" value={form.lastName} error={errors.lastName} onChange={update} required />
            <Field label="Username" name="username" value={form.username} error={errors.username} onChange={update} required />
            <Field label={editing ? 'New Password (leave blank to keep current)' : 'Password'} name="password" type="password" value={form.password} error={errors.password} onChange={update} required={!editing} />
            <label className="field">
              <span>Approval Status *</span>
              <select name="approvalStatus" value={form.approvalStatus} onChange={update}>
                {approvalStatuses.map((status) => <option key={status}>{status}</option>)}
              </select>
              {errors.approvalStatus && <small className="field-error">{errors.approvalStatus}</small>}
            </label>
          </div>
        </fieldset>

        <fieldset>
          <legend>Volunteer information</legend>
          <div className="form-grid">
            <Field label="Preferred Centers" name="preferredCenters" value={form.preferredCenters} onChange={update} />
            <Field label="Skills/Interests" name="skillsInterests" value={form.skillsInterests} onChange={update} />
            <Field label="Availability Times" name="availabilityTimes" value={form.availabilityTimes} onChange={update} />
            <Field label="Address" name="address" value={form.address} onChange={update} />
            <Field label="Home Phone" name="homePhone" type="tel" value={form.homePhone} onChange={update} />
            <Field label="Work Phone" name="workPhone" type="tel" value={form.workPhone} onChange={update} />
            <Field label="Cell Phone" name="cellPhone" type="tel" value={form.cellPhone} onChange={update} />
            <Field label="Email" name="email" type="email" value={form.email} error={errors.email} onChange={update} required />
            <Field label="Educational Background" name="educationalBackground" value={form.educationalBackground} onChange={update} />
            <Field label="Current Licenses" name="currentLicenses" value={form.currentLicenses} onChange={update} />
          </div>
        </fieldset>

        <fieldset>
          <legend>Emergency contact</legend>
          <div className="form-grid">
            <Field label="Contact Name" name="emergencyContactName" value={form.emergencyContactName} onChange={update} />
            <Field label="Home Phone" name="emergencyContactHomePhone" type="tel" value={form.emergencyContactHomePhone} onChange={update} />
            <Field label="Work Phone" name="emergencyContactWorkPhone" type="tel" value={form.emergencyContactWorkPhone} onChange={update} />
            <Field label="Email" name="emergencyContactEmail" type="email" value={form.emergencyContactEmail} onChange={update} />
            <Field label="Address" name="emergencyContactAddress" value={form.emergencyContactAddress} onChange={update} />
          </div>
        </fieldset>

        <fieldset>
          <legend>Documents on file</legend>
          <div className="checkbox-grid">
            <label><input type="checkbox" name="driversLicenseCopyOnFile" checked={form.driversLicenseCopyOnFile} onChange={update} /> Driver's license copy</label>
            <label><input type="checkbox" name="socialSecurityCardCopyOnFile" checked={form.socialSecurityCardCopyOnFile} onChange={update} /> Social Security card copy</label>
          </div>
        </fieldset>

        <div className="form-actions">
          <button type="button" className="secondary" onClick={onClose}>Cancel</button>
          <button type="submit">{editing ? 'Save Changes' : 'Add Volunteer'}</button>
        </div>
      </form>
    </Modal>
  );
}
