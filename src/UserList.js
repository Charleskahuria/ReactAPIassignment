import { useState, useEffect } from "react";
import axios from "axios";
import "./UserList.css";

export default function UserList() {
  let [listOfUsers, setListOfUsers] = useState([]);

  useEffect(() => {
    axios.get("https://jsonplaceholder.typicode.com/users").then((response) => {
      setListOfUsers(response.data);
    });
  }, []);

  return (
    <div className="user-list">
      {listOfUsers.map((user) => (
        <div className="user-card" key={user.id}>
          <div className="user-avatar">{user.name.charAt(0)}</div>
          <div className="user-info">
            <h2 className="user-name">{user.name}</h2>
            <p className="user-email">{user.email}</p>
            <p className="user-company">{user.company.name}</p>
          </div>
          <span className="user-city">{user.address.city}</span>
        </div>
      ))}
    </div>
  );
}
