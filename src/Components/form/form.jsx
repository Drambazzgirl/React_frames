// import { useState, useEffect } from "react";

// function Form() {
//   const [users, setUsers] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const fetchUsers = async () => {
//       const res = await fetch("https://jsonplaceholder.typicode.com/users");
//       const json = await res.json();
//       setUsers(json);
//       setLoading(false);
//     };
//     fetchUsers();
//   }, []);

//   if (loading) return <p>Loading...</p>;

//   return (
//     <div>
//       <h2>Users</h2>
//       {users.map((user) => (
//         <div key={user.id}>
//           <h3>{user.name}</h3>
//           <p>{user.email}</p>
//           <p>{user.phone}</p>
//         </div>
//       ))}
//     </div>
//   );
// }

// export default Form;
