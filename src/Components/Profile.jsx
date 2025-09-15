// Profile.jsx
import { useUser } from '../contexts/UserContext';

export default function Profile() {
  const { user } = useUser();

  if (!user) {
    return <div>🔒 Please log in to see profile.</div>;
  }

  return (
    <div style={{ padding: '20px', border: '1px solid #ddd', borderRadius: '8px', margin: '10px' }}>
      <h3>👤 Welcome, {user.name}!</h3>
      <p>Your ID: {user.id}</p>
    </div>
  );
}