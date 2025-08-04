import React, { useState } from 'react';
import './App.css'
function App() {
  const [username, setUsername] = useState('');
  const [age, setAge] = useState(0);
  const [users, setUsers] = useState([]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setUsers([...users, { username, age }]);
    setUsername('');
    setAge(0);
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <label>Username:</label>
        <input type="text" value={username} onChange={(e) => setUsername(e.target.value)} />
        <br />
        <label>Age:</label>
        <input type="number" value={age} onChange={(e) => setAge(e.target.valueAsNumber)} />
        <br />
        <button type="submit">Submit</button>
      </form>
      <h2>Users List</h2>
      <ul>
        {users.map((user, index) => (
          <li key={index}>
            <p>Username: {user.username}</p>
            <p>Age: {user.age}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;