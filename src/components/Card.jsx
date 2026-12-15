
import Toggle from "./Toggle";

function Card({ extension, onRemove, onToggle }) {
  return (
    <div className="card">
      <div className="card-info">
        <img src={extension.logo} alt={extension.name} />

        <div>
          <h2>{extension.name}</h2>
          <p>{extension.description}</p>
        </div>
      </div>

      <div className="card-actions">
        <button onClick={() => onRemove(extension.id)}>
          Remove
        </button>

        <Toggle
          isActive={extension.isActive}
          onToggle={() => onToggle(extension.id)}
        />
      </div>
    </div>
  );
}

export default Card;
