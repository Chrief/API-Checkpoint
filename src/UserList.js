import React, { useEffect, useState } from "react";
import axios from "axios";
import "./UserList.css"; // add css file

function UserList() {
  const [listOfUser, setListOfUser] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get("https://jsonplaceholder.typicode.com/users").then((res) => {
      setListOfUser(res.data);
      setLoading(false);
    });
  }, []);

  if (loading) return <div className="loader">Loading users...</div>;

  return (
    <div className="lux-container">
      <h2 className="lux-title">✨ User Directory ✨</h2>

      <div className="lux-grid">
        {listOfUser.map((user) => (
          <div key={user.id} className="lux-card">
            <h3 className="lux-name">{user.name}</h3>
            <p>
              <strong>Email:</strong> {user.email}
            </p>
            <p>
              <strong>Phone:</strong> {user.phone}
            </p>
            <p>
              <strong>City:</strong> {user.address.city}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default UserList;
