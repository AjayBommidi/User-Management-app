import React from "react";

function UserList({ users, onDelete }) {
  return (
    <div>
      {users.map((user) => (
        <div key={user.id} style={{ border: "1px solid", margin: "10px", padding: "10px" }}>
          <h3>{user.name}</h3>
          <p>Email: {user.email}</p>
          <p>City: {user.address.city}</p>
          <button onClick={() => onDelete(user.id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}

export default UserList;