import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function Members() {
  const [Members, setMembers] = useState([]);
  const [name, setName] = useState('');

  const fetchMembers = async () => {
    const res = await axios.get('http://localhost:3000/Members');
    setMembers(res.data);
  };

  const addMembers = async () => {
    if (!name) return;
    await axios.post('http://localhost:3000/Members', { name });
    setName('');
    fetchMembers();
  };

  useEffect(() => {
    fetchMembers();
  }, []);

  return (
    <div>
      <h2>Manage Members</h2>
      <input value={name} onChange={e => setName(e.target.value)} className="form-control" placeholder="Member name" />
      <button onClick={addMembers} className="btn btn-success mt-2 mb-4">Add Member</button>
      <ul className="list-group">
        {Members.map(c => <li className="list-group-item" key={c.id}>{c.name}</li>)}
      </ul>
    </div>
  );
}
