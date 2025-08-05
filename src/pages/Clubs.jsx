import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function Clubs() {
  const [clubs, setClubs] = useState([]);
  const [name, setName] = useState('');

  const fetchClubs = async () => {
    const res = await axios.get('http://localhost:3000/clubs');
    setClubs(res.data);
  };

  const addClub = async () => {
    if (!name) return;
    await axios.post('http://localhost:3000/clubs', { name });
    setName('');
    fetchClubs();
  };

  useEffect(() => {
    fetchClubs();
  }, []);

  return (
    <div>
      <h2>Manage Clubs</h2>
      <input value={name} onChange={e => setName(e.target.value)} className="form-control" placeholder="Club name" />
      <button onClick={addClub} className="btn btn-success mt-2 mb-4">Add Club</button>
      <ul className="list-group">
        {clubs.map(c => <li className="list-group-item" key={c.id}>{c.name}</li>)}
      </ul>
    </div>
  );
}
