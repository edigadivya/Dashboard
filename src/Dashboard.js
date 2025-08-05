import React, { useEffect, useState } from 'react';
import Rewards from './Rewards';

export default function Dashboard() {
  const [data, setData] = useState({});

  useEffect(() => {
    fetch("http://localhost:5000/api/intern")
      .then(res => res.json())
      .then(setData);
  }, []);

  return (
    <div>
      <h1>Intern Dashboard</h1>
      <p><strong>Name:</strong> {data.name}</p>
      <p><strong>Referral Code:</strong> {data.referralCode}</p>
      <p><strong>Total Donations:</strong> ₹{data.donations}</p>
      <Rewards />
    </div>
  );
}