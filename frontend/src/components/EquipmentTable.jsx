import React from 'react';

const EquipmentTable = ({ equipment, onEdit, onDelete }) => {
  if (equipment.length === 0) {
    return <p className="empty-text">No equipment found</p>;
  }

  return (
    <div className="card">
      <h2 className="card-title">Equipment List</h2>

      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Type</th>
              <th>Status</th>
              <th>Last Cleaned</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {equipment.map(item => (
              <tr key={item.id}>
                <td>{item.name}</td>
                <td>{item.type}</td>
                <td>
                  <span className={`badge ${item.status.replace(' ', '-').toLowerCase()}`}>
                    {item.status}
                  </span>
                </td>
                <td>{item.lastCleanedDate}</td>
                <td>
                  <button className="btn small" onClick={() => onEdit(item)}>Edit</button>
                  <button className="btn danger small" onClick={() => onDelete(item.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default EquipmentTable;
