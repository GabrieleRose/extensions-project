
import Switch from "react-switch";

function Toggle({ isActive, onToggle }) {
  return (
    <Switch
      checked={isActive}
      onChange={onToggle}
      onColor="#c7231a"
      offColor="#555555"
      checkedIcon={false}
      uncheckedIcon={false}
      height={22}
      width={40}
      handleDiameter={16}
    />
  );
}

export default Toggle;
