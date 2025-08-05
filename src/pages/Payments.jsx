// src/pages/Payments.jsx
import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function Payments() {
  const [payments, setPayments] = useState([]);
  const [memberId, setMemberId] = useState('');
  const [amount, setAmount] = useState('');
  const [paymentDate, setPaymentDate] = useState('');

  const fetchPayments = async () => {
    try {
      const res = await axios.get('http://localhost:3000/payments');
      setPayments(res.data);
    } catch (err) {
      console.error('Failed to fetch payments:', err);
    }
  };

  const addPayment = async () => {
    if (!memberId || !amount || !paymentDate) {
      alert('All fields are required');
      return;
    }

    try {
      await axios.post('http://localhost:3000/payments', {
        member_id: memberId,
        amount: parseFloat(amount),
        payment_date: paymentDate,
      });
      setMemberId('');
      setAmount('');
      setPaymentDate('');
      fetchPayments();
    } catch (err) {
      console.error('Failed to add payment:', err);
      alert('Error adding payment');
    }
  };

  const deletePayment = async (id) => {
    if (!window.confirm('Delete this payment?')) return;
    try {
      await axios.delete(`http://localhost:3000/payments/${id}`);
      fetchPayments();
    } catch (err) {
      console.error('Failed to delete payment:', err);
      alert('Error deleting payment');
    }
  };

  useEffect(() => {
    fetchPayments();
  }, []);

  return (
    <div>
      <h2>Manage Payments</h2>

      <div className="mb-3">
        <label className="form-label">Member ID</label>
        <input
          type="number"
          className="form-control"
          value={memberId}
          onChange={(e) => setMemberId(e.target.value)}
        />
      </div>

      <div className="mb-3">
        <label className="form-label">Amount</label>
        <input
          type="number"
          step="0.01"
          className="form-control"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
      </div>

      <div className="mb-3">
        <label className="form-label">Payment Date</label>
        <input
          type="date"
          className="form-control"
          value={paymentDate}
          onChange={(e) => setPaymentDate(e.target.value)}
        />
      </div>

      <button onClick={addPayment} className="btn btn-success mb-4">
        Add Payment
      </button>

      <table className="table table-bordered">
        <thead>
          <tr>
            <th>Payment ID</th>
            <th>Member</th>
            <th>Amount</th>
            <th>Date</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {payments.map((p) => (
            <tr key={p.id}>
              <td>{p.id}</td>
              <td>{p.member_name}</td>
              <td>${parseFloat(p.amount).toFixed(2)}</td>
              <td>{p.payment_date}</td>
              <td>
                <button onClick={() => deletePayment(p.id)} className="btn btn-danger btn-sm">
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
