// // UserDetailPage.jsx
// import { useState, useEffect } from 'react';
// import { useParams, Link } from 'react-router-dom';

// export default function UserDetailPage() {
//   const { id } = useParams(); // 👈 Get :id from URL
//   const [user, setUser] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   console.log({id})

//   useEffect(() => {
//     fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
//       .then(res => {
//         if (!res.ok) throw new Error('User not found');
//         return res.json();
//       })
//       .then(data => {
//         setUser(data);
//         setLoading(false);
//       })
//       .catch(err => {
//         setError(err.message);
//         setLoading(false);
//       });
//   }, [id]); // 👈 Re-run if id changes (e.g., from /users/1 → /users/2)

//   if (loading) return <p>Loading user profile...</p>;
//   if (error) return (
//     <div>
//       <p style={{ color: 'red' }}>❌ {error}</p>
//       <Link to="/users">← Back to Users</Link>
//     </div>
//   );

//   return (
//     <div style={{ padding: '20px', maxWidth: '600px', margin: '0 auto' }}>
//       <h1>👤 {user.name}</h1>
//       <p><strong>Username:</strong> {user.username}</p>
//       <p><strong>Email:</strong> {user.email}</p>
//       <p><strong>Phone:</strong> {user.phone}</p>
//       <p><strong>Website:</strong> <a href={`https://${user.website}`} target="_blank" rel="noreferrer">{user.website}</a></p>

//       <div style={{ marginTop: '20px', padding: '16px', background: '#f5f5f5', borderRadius: '8px' }}>
//         <h3>🏢 Company</h3>
//         <p><strong>{user.company.name}</strong></p>
//         <p>{user.company.catchPhrase}</p>
//         <p><em>“{user.company.bs}”</em></p>
//       </div>

//       <div style={{ marginTop: '20px' }}>
//         <Link to="/users" style={{ color: '#007bff' }}>← Back to Users</Link>
//       </div>
//     </div>
//   );
// }

// Replace fetch with store
import { useUserStore } from '../store/useUserStore';
import { useParams, Link } from 'react-router-dom';
import { useState, useEffect } from 'react';

export default function UserDetailPage() {
  const { id } = useParams();
  const { users, fetchUsers } = useUserStore();

  // Find user from store
  const user = users.find(u => u.id == id); // == for string/number match

  // If not found, try refetching
  useEffect(() => {
    if (!user) {
      fetchUsers();
    }
  }, [id, user, fetchUsers]);

  if (!user) return <p>Loading...</p>;

  return (
    <div style={{ padding: '20px', maxWidth: '600px', margin: '0 auto' }}>
      <h1>👤 {user.name}</h1>
      <p><strong>Username:</strong> {user.username}</p>
      <p><strong>Email:</strong> {user.email}</p>
      <p><strong>Phone:</strong> {user.phone}</p>
      <p><strong>Website:</strong> <a href={`https://${user.website}`} target="_blank" rel="noreferrer">{user.website}</a></p>

      <div style={{ marginTop: '20px', padding: '16px', background: '#f5f5f5', borderRadius: '8px' }}>
        <h3>🏢 Company</h3>
        <p><strong>{user.company.name}</strong></p>
        <p>{user.company.catchPhrase}</p>
        <p><em>“{user.company.bs}”</em></p>
      </div>

      <div style={{ marginTop: '20px' }}>
        <Link to="/users" style={{ color: '#007bff' }}>← Back to Users</Link>
      </div>
    </div>
  );
}