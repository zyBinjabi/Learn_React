import { useState, useRef, useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import ButtonAdd from './Components/ButtonAdd';
import UserForm from './Components/UserForm'; // 👈 Import it
import { useLocalStorage } from './hooks/useLocalStorage';
import LoginButton from './Components/LoginButton';
import Profile from './Components/Profile';

import { Routes, Route, Link } from 'react-router-dom'; // 👈 Import routing tools
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import UsersPage from './pages/UsersPage';
import UserDetailPage from './pages/UserDetailPage';
import NotFoundPage from './pages/NotFoundPage';



function App() {
  // 🎯 Initialize state: count starts at 0
  // const [count, setCount] = useState(0);
  // const [users, setUsers] = useState([{ name: 'Ali' }]);

  const [count, setCount] = useLocalStorage('count', 0);
  const [users, setUsers] = useLocalStorage('users', [{ name: 'Ali' }]);


  const [isAdding, setIsAdding] = useState(false); // 🆕 Controls popup visibility
  const [inputValue, setInputValue] = useState('');

  const inputRef = useRef(null); // 🆕 To auto-focus input
  const buttonRef = useRef(null);

  // 🖱️ Handler to update state
  const handleAdd = () => {
    setCount(count + 1); // 🆕 Update state → React re-renders!
  };

  // 🖱️ Handler to update state
  const handleUser = () => {
    setUsers([
      ...users,                    // 👈 keep all existing users
      { name: 'New User ' + (users.length + 1) }  // 👈 add new user
    ]);
  };

  // 🆕 Handle adding user with typed name
  const handleAddUser = () => {
    if (inputValue.trim() === '') return; // Don't add empty names

    setUsers([
      ...users,
      { name: inputValue }
    ]);

    setCount(count + 1); // Optional: also increment counter
    setInputValue('');   // Clear input after adding
  };

  // 🆕 Handle opening popup
  const handleAddUserClick = () => {
    setIsAdding(true);
    setInputValue('');
  };

  // 🆕 Handle saving (Enter or blur)
  const handleSaveUser = () => {
    if (inputValue.trim() === '') {
      setIsAdding(false);
      return;
    }

    setUsers([...users, { name: inputValue }]);
    setCount(count + 1);
    setIsAdding(false);
    setInputValue('');
  };

  // 🆕 Handle key press (Enter / Escape)
  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleSaveUser();
    } else if (e.key === 'Escape') {
      setIsAdding(false);
    }
  };

  // 🆕 Auto-focus input when popup opens
  useEffect(() => {
    if (isAdding && inputRef.current) {
      inputRef.current.focus();
      console.log("count: ", count)
      console.log("users: ", users)
      console.log("isAdding: ", isAdding)
      console.log("inputValue: ", inputValue)
      console.log("inputRef: ", inputRef)
      console.log("buttonRef: ", buttonRef)
    }
  }, [isAdding]);

  // 🔄 Reset everything
  const handleReset = () => {
    setCount(0);
    setUsers([{ name: 'Ali' }]);
    setIsAdding(false);
    setInputValue('');
  };


  return (
    <>
      <div style={{
        padding: "20px",
        maxWidth: "800px",
        margin: "0 auto",
        minHeight: "100vh", // full viewport height
        boxSizing: "border-box",
      }}
      >
        <h1>⚛️ My React App with Router</h1>

        {/* 👇 Navigation Links */}
        {/* 👇 Navigation Links */}
        <nav className="mb-5 p-3 bg-gray-100 rounded-lg flex items-center">
          <Link
            to="/"
            className="mx-2 text-blue-600 hover:underline"
          >
            🏠 Home
          </Link>
          <Link
            to="/about"
            className="mx-2 text-blue-600 hover:underline"
          >
            ℹ️ About
          </Link>
          <Link
            to="/users"
            className="mx-2 text-blue-600 hover:underline"
          >
            👥 Users
          </Link>

          {/* 👇 Push login button to the right */}
          <div className="ml-auto">
            <LoginButton />
          </div>
        </nav>


        {/* 👇 Route Definitions */}
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/users" element={<UsersPage />} />
          <Route path="/users/:id" element={<UserDetailPage />} /> {/* 👈 NEW */}

          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </div>


      <div style={{ padding: '40px', textAlign: 'center' }}>
        <h1>🔐 Context API Demo</h1>
        <LoginButton />
        <br /><br />
        <Profile />
      </div>

      <div style={{ padding: '40px', textAlign: 'center' }}>
        <h1>Click Counter 🎯</h1>

        {/* 🖼️ Display current state */}
        <h2>Clicked: {count} times</h2>
        <h2>Users:</h2>
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {users.map((user, index) => (
            <li key={index} style={{ padding: '8px', margin: '4px', backgroundColor: '#f0f0f0', borderRadius: '4px' }}>
              👤 {user.name}
            </li>
          ))}
        </ul>

        {/* 👇 Input Field */}
        {/* 👇 Popup Input */}
        {isAdding && (
          <div
            style={{
              marginTop: '20px',
              padding: '16px',
              backgroundColor: '#fff',
              border: '2px solid #007bff',
              borderRadius: '8px',
              boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
              display: 'inline-block',
            }}
            onBlur={(e) => {
              // Only close if clicked outside the popup
              if (!e.currentTarget.contains(e.relatedTarget)) {
                handleSaveUser();
              }
            }}
            tabIndex={-1} // Makes div focusable for blur
          >
            <input
              ref={inputRef}
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Enter user name..."
              style={{
                padding: '10px',
                fontSize: '16px',
                border: '2px solid #ccc',
                borderRadius: '4px',
                outline: 'none',
                minWidth: '250px',
              }}
            // autoFocus
            />
            <div style={{ marginTop: '8px', fontSize: '12px', color: '#666' }}>
              Press <kbd>Enter</kbd> to save, <kbd>Esc</kbd> to cancel
            </div>
          </div>
        )}
        <br /><br />

        {/* 👇 Add User Button */}
        {!isAdding && (
          <ButtonAdd
            ref={buttonRef}
            onClick={handleAddUserClick}>
            ➕ Add User
          </ButtonAdd>
        )}

        {/* 🎛️ Button that updates state */}
        <ButtonAdd onClick={handleAdd}>
          ➕ Add Click
        </ButtonAdd>

        {/* 🧊 Bonus: Reset button */}
        <br /><br />
        <ButtonAdd onClick={handleReset} disabled={count === 0 && users.length === 1}
        >
          🔄 Reset
        </ButtonAdd>


        <div style={{ padding: '40px' }}>
          <h1>📝 User Form Demo</h1>
          <UserForm />  {/* 👈 Use it here */}
        </div>

      </div>
    </>
  )
}

export default App
