import Button from "./Button";
import Toggle from "./Toggle";

export default function Card({ logo, name, description, isActive, onToggle, onRemove }) {
  return (
    <div className="card">
      <div className="card-top">
        <img src={logo} alt={name} />
        <div className="card-text">
          <h2>{name}</h2>
          <p>{description}</p>
        </div>
      </div>

      <div className="card-bottom">
        <Button label="Remove" onClick={onRemove} />
        <Toggle isActive={isActive} onToggle={onToggle} />
      </div>
    </div>
  );
}
//the parenthesis are props. we want isActive for the switch.