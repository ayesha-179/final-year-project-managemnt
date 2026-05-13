export default function Button({ children, onClick, type = 'primary', disabled }) {
  return (
    <button
      disabled={disabled}
      onClick={onClick}
      className={type === 'primary' ? 'primary-btn' : 'secondary-btn'}
    >
      {children}
    </button>
  );
}