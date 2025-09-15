import UserList from '../Components/UserList';
import { useUser } from '../contexts/UserContext';

export default function UsersPage() {
  const { user } = useUser();

  return (
    <div style={{ padding: '20px' }}>
      <h1>👥 Users Page</h1>
      {user ? (
        <p>Logged in as: <strong>{user.name}</strong></p>
      ) : (
        <p>🔒 Please log in to see users.</p>
      )}

      <hr style={{ margin: '20px 0' }} />

      {/* 👇 Render fetched user list */}
      <UserList />
    </div>
  );
}