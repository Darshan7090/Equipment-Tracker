import React, { useEffect, useState } from 'react';
import Header from './components/Header';
import EquipmentForm from './components/EquipmentForm';
import EquipmentTable from './components/EquipmentTable';
import * as api from './services/api';

const App = () => {
  const [equipment, setEquipment] = useState([]);
  const [editing, setEditing] = useState(null);

  const loadEquipment = async () => {
    const data = await api.getEquipment();
    setEquipment(data);
  };

  useEffect(() => {
    loadEquipment();
  }, []);

  const handleSubmit = async (data) => {
    editing
      ? await api.updateEquipment(editing.id, data)
      : await api.createEquipment(data);

    setEditing(null);
    loadEquipment();
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete this equipment?')) {
      await api.deleteEquipment(id);
      loadEquipment();
    }
  };

  return (
    <div className="app">
      <Header />

      <main className="dashboard">
        {/* LEFT PANEL */}
        <div className="left-panel">
          <EquipmentForm
            equipment={editing}
            onSubmit={handleSubmit}
            onCancel={() => setEditing(null)}
          />
        </div>

        {/* RIGHT PANEL */}
        <div className="right-panel">
          <EquipmentTable
            equipment={equipment}
            onEdit={setEditing}
            onDelete={handleDelete}
          />
        </div>
      </main>
    </div>
  );
};

export default App;
