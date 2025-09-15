// LoginButton.jsx
import { useUser } from '../contexts/UserContext';

export default function LoginButton() {
  const { user, login, logout } = useUser();

  if (user) {
    return (
      <button onClick={logout} style={{ padding: '8px 16px' }}>
        👋 Logout {user.name}
      </button>
    );
  }

  return (
    <button
      onClick={() => login('Ali')}
      style={{ padding: '8px 16px', backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: '4px' }}
    >
      🔑 Login as Ali
    </button>
  );
}