// src/pages/Checkins.jsx
import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function Checkins() {
  const [checkins, setCheckins] = useState([]);
  const [memberId, setMemberId] = useState('');

  const fetchCheckins = async () => {
    try {
      const res = await axios.get('http://localhost:3000/checkins');
      setCheckins(res.data);
    } catch (err) {
      console.error('Failed to fetch check-ins:', err);
    }
  };

  const addCheckin = async () => {
    if (!memberId) {
      alert('Member ID is required');
      return;
    }

    try {
      await axios.post('http://localhost:3000/checkins', {
        member_id: parseInt(memberId)
      });
      setMemberId('');
      fetchCheckins();
    } catch (err) {
      console.error('Failed to add check-in:', err);
      alert('Error adding check-in');
    }
  };

  const deleteCheckin = async (id) => {
    if (!window.confirm('Delete this check-in?')) return;
    try {
      await axios.delete(`http://localhost:3000/checkins/${id}`);
      fetchCheckins();
    } catch (err) {
      console.error('Failed to delete check-in:', err);
      alert('Error deleting check-in');
    }
  };

  useEffect(() => {
    fetchCheckins();
  }, []);

  return (
    <div>
      <h2>Manage Check-ins</h2>

      <div className="mb-3">
        <label className="form-label">Member ID</label>
        <input
          type="number"
          className="form-control"
          value={memberId}
          onChange={(e) => setMemberId(e.target.value)}
        />
      </div>

      <button onClick={addCheckin} className="btn btn-success mb-4">
        Add Check-in
      </button>

      <table className="table table-bordered">
        <thead>
          <tr>
            <th>Check-in ID</th>
            <th>Member Name</th>
            <th>Check-in Time</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {checkins.map((c) => (
            <tr key={c.id}>
              <td>{c.id}</td>
              <td>{c.member_name}</td>
              <td>{new Date(c.checkin_time).toLocaleString()}</td>
              <td>
                <button onClick={() => deleteCheckin(c.id)} className="btn btn-danger btn-sm">
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
