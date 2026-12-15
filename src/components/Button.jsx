
function Button({ label, isSelected, onClick }) {
  return (
    <button
      onClick={onClick}
      className={isSelected ? "selected" : ""}
    >
      {label}
    </button>
  );
}

export default Button;
