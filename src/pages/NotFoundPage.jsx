import {  Link } from 'react-router-dom'; // 👈 Import routing tools

export default function NotFoundPage() {
  return (
    <div style={{ padding: '40px', textAlign: 'center' }}>
      <h1>404</h1>
      <p>Page not found 😢</p>
      <Link to="/" style={{ color: '#007bff' }}>Go Home</Link>
    </div>
  );
}