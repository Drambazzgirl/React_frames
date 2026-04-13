import { useState, useEffect } from "react";
import "./Demo.css";

function Demo() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUsers = async () => {
      const res = await fetch("https://jsonplaceholder.typicode.com/users");
      const json = await res.json();
      setUsers(json);
      setLoading(false);
    };
    fetchUsers();
  }, []);

  if (loading) return <p>Loading...</p>;

  return (
    <div className="grid">
      {users.map((user) => (
        <div key={user.id} className="card">
          <p>{user.id}</p>
          <h3>Name: {user.name}</h3>
          <p>Username: {user.username}</p>
          <p>Email: {user.email}</p>
          <p>Street: {user.address.street}</p>
          <p>Suite: {user.address.suite}</p>
          <p>City: {user.address.city}</p>
          <p>Zipcode: {user.address.zipcode}</p>
          <p>Lat: {user.address.geo.lat}</p>
          <p>Lng: {user.address.geo.lng}</p>
          <p>Phone: {user.phone}</p>
          <p>Website: {user.website}</p>
          <p>Company: {user.company.name}</p>
          <p>CatchPhrase: {user.company.catchPhrase}</p>
          <p>Bs: {user.company.bs}</p>
        </div>
      ))}
    </div>
  );
}

export default Demo;