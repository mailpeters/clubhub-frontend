import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function Payments() {
  const [Payments, setPayments] = useState([]);
  const [name, setName] = useState('');

  const fetchPayments = async () => {
    const res = await axios.get('http://localhost:3000/Payments');
    setPayments(res.data);
  };

  const addpayment = async () => {
    if (!name) return;
    await axios.post('http://localhost:3000/Payments', { name });
    setName('');
    fetchPayments();
  };

  useEffect(() => {
    fetchPayments();
  }, []);

  return (
    <div>
      <h2>Manage Payments</h2>
      <input value={name} onChange={e => setName(e.target.value)} className="form-control" placeholder="payment name" />
      <button onClick={addpayment} className="btn btn-success mt-2 mb-4">Add payment</button>
      <ul className="list-group">
        {Payments.map(c => <li className="list-group-item" key={c.id}>{c.name}</li>)}
      </ul>
    </div>
  );
}
