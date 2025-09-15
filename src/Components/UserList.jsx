// import { useState, useEffect } from 'react';
// import { useUserStore } from '../store/useUserStore';
// import { Link } from 'react-router-dom';


// export default function UserList() {
//   const [users, setUsers] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [search, setSearch] = useState('');

//   // 🔄 Extract fetching into reusable function
//   const fetchUsers = () => {
//     setLoading(true);
//     setError(null);

//     fetch('https://jsonplaceholder.typicode.com/users')
//       .then(response => {
//         if (!response.ok) throw new Error('Failed to fetch users');
//         return response.json();
//       })
//       .then(data => {
//         setUsers(data);
//         setLoading(false);
//       })
//       .catch(err => {
//         setError(err.message);
//         setLoading(false);
//       });
//   };

//   // 🚀 Fetch on mount
//   useEffect(() => {
//     fetchUsers();
//   }, []);

//   // 🔍 Filter logic
//   const filteredUsers = users.filter(user =>
//     user.name.toLowerCase().includes(search.toLowerCase()) ||
//     user.email.toLowerCase().includes(search.toLowerCase())
//   );

//   if (loading) return <p>Loading users... <button onClick={fetchUsers}>↻ Retry</button></p>;
//   if (error) return (
//     <div>
//       <p style={{ color: 'red' }}>❌ {error}</p>
//       <button
//         onClick={fetchUsers}
//         style={{
//           padding: '6px 12px',
//           background: '#007bff',
//           color: 'white',
//           border: 'none',
//           borderRadius: '4px',
//           cursor: 'pointer'
//         }}
//       >
//         🔄 Refetch Users
//       </button>
//     </div>
//   );

//   return (
//     <div>
//       <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
//         <h2>👥 Fetched Users</h2>
//         {/* 👇 Refetch Button */}
//         <button
//           onClick={fetchUsers}
//           style={{
//             padding: '6px 12px',
//             background: '#28a745',
//             color: 'white',
//             border: 'none',
//             borderRadius: '4px',
//             cursor: 'pointer'
//           }}
//         >
//           🔄 Refetch
//         </button>
//       </div>

//       <input
//         type="text"
//         placeholder="Search by name or email..."
//         value={search}
//         onChange={(e) => setSearch(e.target.value)}
//         style={{
//           padding: '8px',
//           fontSize: '16px',
//           width: '100%',
//           marginBottom: '16px',
//           border: '2px solid #ddd',
//           borderRadius: '4px'
//         }}
//       />

//       <p>Found {filteredUsers.length} user(s)</p>

//       <ul style={{ listStyle: 'none', padding: 0 }}>
//         {filteredUsers.map(user => (
//           <li
//             key={user.id}
//             style={{
//               padding: '10px',
//               margin: '6px 0',
//               background: '#f9f9f9',
//               borderRadius: '4px',
//               display: 'flex',
//               justifyContent: 'space-between',
//               alignItems: 'center'
//             }}
//           >
//             <span>👤 {user.name}</span>
//             <div>
//               <span>{user.email}</span>
//               <Link
//                 to={`/users/${user.id}`}
//                 style={{
//                   marginLeft: '16px',
//                   padding: '4px 8px',
//                   background: '#007bff',
//                   color: 'white',
//                   textDecoration: 'none',
//                   borderRadius: '4px'
//                 }}
//               >
//                 View
//               </Link>
//             </div>
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// }

// ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------

// import { useUserStore } from '../store/useUserStore';
// import { Link } from 'react-router-dom';
// import { useState, useEffect } from 'react';

// export default function UserList() {
//     // ✅ Subscribe to store values
//     const { users, loading, error, fetchUsers, searchTerm, setSearchTerm, getFilteredUsers } = useUserStore();

//     // ✅ Get filtered users using derived state
//     // const filteredUsers = useUserStore(state =>
//     //     state.searchTerm
//     //         ? state.users.filter(user =>
//     //             user.name.toLowerCase().includes(state.searchTerm.toLowerCase()) ||
//     //             user.email.toLowerCase().includes(state.searchTerm.toLowerCase())
//     //         )
//     //         : state.users
//     // );
//     // ✅ Call the store’s computed function
//     const filteredUsers = getFilteredUsers();


//     // On mount, fetch users
//     useEffect(() => {
//         fetchUsers();
//     }, [fetchUsers]);

//     if (loading && users.length === 0) return <p>Loading...</p>;
//     if (error) return <p style={{ color: 'red' }}>❌ {error}</p>;

//     return (
//         <div>
//             <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
//                 <h2>👥 Users ({filteredUsers.length})</h2>
//                 <button onClick={fetchUsers} style={{ padding: '6px 12px', background: '#007bff', color: 'white', border: 'none', borderRadius: '4px' }}>
//                     🔄 Refetch
//                 </button>
//             </div>

//             <input
//                 type="text"
//                 placeholder="Search users..."
//                 value={searchTerm || ''}
//                 onChange={(e) => setSearchTerm(e.target.value)}
//                 style={{ width: '100%', padding: '8px', marginBottom: '16px' }}
//             />

//             <ul style={{ listStyle: 'none', padding: '0' }}>
//                 {filteredUsers.map(user => (
//                     <li key={user.id} style={{ padding: '10px', margin: '6px 0', background: '#f9f9f9', borderRadius: '4px', display: 'flex', justifyContent: 'space-between' }}>
//                         <span>{user.name}</span>
//                         <div>
//                             <Link to={`/users/${user.id}`} style={{ marginLeft: '8px', color: '#007bff' }}>View</Link>
//                             {/* Later: Add delete button here */}
//                         </div>
//                     </li>
//                 ))}
//             </ul>
//         </div>
//     );
// }

// ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------

import styles from './UserList.module.css'; // 👈 Import as object
import { useUserStore } from '../store/useUserStore';
import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';


export default function UserList() {
  const { users, loading, error, fetchUsers, searchTerm, setSearchTerm, getFilteredUsers } = useUserStore();
  const filteredUsers = getFilteredUsers();

  useEffect(() => {
    if (users.length === 0) fetchUsers();
  }, [fetchUsers, users.length]);

  if (loading && users.length === 0) return <p className="text-gray-500">Loading...</p>;
  if (error) return <p className="text-red-500">❌ {error}</p>;

return (
  <div className="min-h-screen p-6 max-w-3xl mx-auto">
    {/* Header */}
    <div className="flex justify-between items-center mb-6">
      <h2 className="text-2xl font-bold text-gray-800">
        👥 Users ({filteredUsers.length})
      </h2>
      <button
        onClick={fetchUsers}
        className="px-4 py-2 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 transition"
      >
        🔄 Refetch
      </button>
    </div>

    {/* Search Input */}
    <input
      type="text"
      placeholder="Search users..."
      value={searchTerm || ""}
      onChange={(e) => setSearchTerm(e.target.value)}
      className="w-full p-3 border border-gray-300 rounded-lg mb-6 focus:outline-none focus:ring-2 focus:ring-blue-500"
    />

    {/* Users List */}
    <ul className="space-y-3">
      {filteredUsers.map((user) => (
        <li
          key={user.id}
          className="p-4 bg-white border rounded-lg flex justify-between items-center shadow-sm hover:shadow-md transition"
        >
          <span className="font-medium text-gray-700">{user.name}</span>
          <Link
            to={`/users/${user.id}`}
            className="px-3 py-1 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition"
          >
            View
          </Link>
        </li>
      ))}
    </ul>
  </div>
);

}
