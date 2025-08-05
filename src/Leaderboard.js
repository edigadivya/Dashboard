import React from 'react';

export default function Leaderboard() {
  const leaderboard = [
    { name: "Alice", donations: 9000 },
    { name: "Divya", donations: 4350 },
    { name: "Bob", donations: 2200 },
  ];

  return (
    <div>
      <h2>Leaderboard</h2>
      <ol>
        {leaderboard.map((entry, i) => (
          <li key={i}>{entry.name} - ₹{entry.donations}</li>
        ))}
      </ol>
    </div>
  );
}