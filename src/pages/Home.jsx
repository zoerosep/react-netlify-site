import { useState } from "react";
import data from "../data";
import Card from "../components/Card";
import Button from "../components/Button";

export default function Home() {
  const [extensions, setExtensions] = useState(data);
  const [filter, setFilter] = useState("all");

  function handleRemove(id) {
    setExtensions(extensions.filter((item) => item.id !== id));
  }

  function handleToggle(id) {
    setExtensions(
      extensions.map((item) =>
        item.id === id ? { ...item, isActive: !item.isActive } : item
      )
    );
  }

  function getVisibleExtensions() {
    if (filter === "active") return extensions.filter((item) => item.isActive);
    if (filter === "inactive") return extensions.filter((item) => !item.isActive);
    return extensions;
  }

  return (
    <div className="container">
      <div className="nav">
        <h2>Extensions List</h2>
        <div className="navButtons">
      <Button label="All" onClick={() => setFilter("all")}
        className={filter === "all" ? "filter-btn selected" : "filter-btn"} />
      <Button label="Active" onClick={() => setFilter("active")}
        className={filter === "active" ? "filter-btn selected" : "filter-btn"} />
      <Button label="Inactive" onClick={() => setFilter("inactive")}
            className={filter === "inactive" ? "filter-btn selected" : "filter-btn"} />
          </div>
        </div>
<div className="card-grid">
  {getVisibleExtensions().map((item) => (
    <Card
      key={item.id}
      logo={item.logo}
      name={item.name}
      description={item.description}
      isActive={item.isActive}
      onToggle={() => handleToggle(item.id)}
      onRemove={() => handleRemove(item.id)}
    />
  ))}
</div>
    </div>
  );
}