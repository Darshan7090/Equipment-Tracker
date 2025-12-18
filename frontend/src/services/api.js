const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

export const getEquipment = async () => {
  const res = await fetch(`${API_URL}/equipment`);
  return res.json();
};

export const createEquipment = async (data) => {
  const res = await fetch(`${API_URL}/equipment`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
  return res.json();
};

export const updateEquipment = async (id, data) => {
  const res = await fetch(`${API_URL}/equipment/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
  return res.json();
};

export const deleteEquipment = async (id) => {
  const res = await fetch(`${API_URL}/equipment/${id}`, {
    method: 'DELETE'
  });
  return res.json();
};
