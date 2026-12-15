function Toggle({ isActive, onToggle }) {
  return (
    <button
      type="button"
      className={`toggle ${isActive ? "active" : "inactive"}`}
      onClick={onToggle}
      aria-label="toggle extension status"
      aria-pressed={isActive}
    >
      <span className="toggle-circle"></span>
    </button>
  );
}

export default Toggle;
