import { render, screen, fireEvent } from '@testing-library/react';
import ButtonAdd from './ButtonAdd';

describe('ButtonAdd', () => {
  test('renders default text when no children', () => {
    render(<ButtonAdd />);
    expect(screen.getByText('➕ Add Item')).toBeInTheDocument();
  });

  test('renders custom children', () => {
    render(<ButtonAdd>🚀 Launch</ButtonAdd>);
    expect(screen.getByText('🚀 Launch')).toBeInTheDocument();
  });

  test('calls onClick when clicked', () => {
    const handleClick = vi.fn(); // 👈 Vitest mock function
    render(<ButtonAdd onClick={handleClick}>Click Me</ButtonAdd>);

    fireEvent.click(screen.getByText('Click Me'));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  test('is disabled when disabled prop is true', () => {
    render(<ButtonAdd disabled>Disabled</ButtonAdd>);
    const button = screen.getByText('Disabled');
    expect(button).toBeDisabled();
    expect(button).toHaveStyle('background-color: #ccc');
  });
});