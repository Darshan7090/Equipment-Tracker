import React, { useEffect, useState } from 'react';

const EquipmentForm = ({ equipment, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    name: '',
    type: 'Machine',
    status: 'Active',
    lastCleanedDate: ''
  });

  useEffect(() => {
    if (equipment) {
      setFormData(equipment);
    }
  }, [equipment]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
    if (!equipment) {
      setFormData({
        name: '',
        type: 'Machine',
        status: 'Active',
        lastCleanedDate: ''
      });
    }
  };

  return (
    <div className="card">
      <h2 className="card-title">
        {equipment ? 'Edit Equipment' : 'Add Equipment'}
      </h2>

      <form className="form-grid" onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Equipment Name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <select name="type" value={formData.type} onChange={handleChange}>
          <option>Machine</option>
          <option>Vessel</option>
          <option>Tank</option>
          <option>Mixer</option>
        </select>

        <select name="status" value={formData.status} onChange={handleChange}>
          <option>Active</option>
          <option>Inactive</option>
          <option>Under Maintenance</option>
        </select>

        <input
          type="date"
          name="lastCleanedDate"
          value={formData.lastCleanedDate}
          onChange={handleChange}
          required
        />

        <div className="form-actions">
          <button className="btn primary" type="submit">
            {equipment ? 'Update' : 'Add'}
          </button>

          {equipment && (
            <button className="btn ghost" type="button" onClick={onCancel}>
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
};

export default EquipmentForm;
