import React from 'react';
import Dashboard from './Dashboard';
import Login from './Login';
import Leaderboard from './Leaderboard';

function App() {
  return (
    <div>
      <Login />
      <hr />
      <Dashboard />
      <hr />
      <Leaderboard />
    </div>
  );
}

export default App;