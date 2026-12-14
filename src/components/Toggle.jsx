import Switch from "react-switch";

export default function Toggle({ isActive, onToggle }) {
  return <Switch checked={isActive} onChange={onToggle}       checkedIcon={false}
      uncheckedIcon={false} />;
}