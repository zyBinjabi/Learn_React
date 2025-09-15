// ButtonAdd.jsx
import { forwardRef } from 'react'; // 👈 Import forwardRef


// Wrap component with forwardRef
const ButtonAdd = forwardRef(({ onClick, children, disabled = false }, ref) => {
  return (
    <button
      ref={ref}  // 👈 Now ref attaches to real <button> DOM element
      onClick={onClick}
      disabled={disabled}
      style={{
        padding: '12px 24px',
        fontSize: '16px',
        fontWeight: 'bold',
        color: '#fff',
        backgroundColor: disabled ? '#ccc' : '#007bff',
        border: 'none',
        borderRadius: '8px',
        cursor: disabled ? 'not-allowed' : 'pointer',
        transition: 'background-color 0.3s ease, transform 0.2s ease',
        boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
      }}
      onMouseDown={(e) => !disabled && (e.target.style.transform = 'scale(0.97)')}
      onMouseUp={(e) => !disabled && (e.target.style.transform = 'scale(1)')}
      onMouseLeave={(e) => !disabled && (e.target.style.transform = 'scale(1)')}
    >
      {children || '➕ Add Item'}
    </button>
  );
});

export default ButtonAdd;