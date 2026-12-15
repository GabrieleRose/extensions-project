
import { useState } from "react";
import data from "../data";
import Button from "../components/Button.jsx";
import Card from "../components/Card.jsx";

function Home() {
  const [extensions, setExtensions] = useState(data);
  const [filter, setFilter] = useState("all");
  const [theme, setTheme] = useState("dark");

  // update the selected filter
  function handleFilterChange(newFilter) {
    setFilter(newFilter);
  }

  // switch between light and dark mode
  function handleThemeChange() {
    setTheme((currentTheme) =>
      currentTheme === "dark" ? "light" : "dark"
    );
  }

  // filter extensions based on their active status
  function filterExtensions() {
    if (filter === "active") {
      return extensions.filter((extension) => extension.isActive);
    }

    if (filter === "inactive") {
      return extensions.filter((extension) => !extension.isActive);
    }

    return extensions;
  }

  // toggle an extension's active status
  function handleToggle(id) {
    setExtensions((currentExtensions) =>
      currentExtensions.map((extension) =>
        extension.id === id
          ? { ...extension, isActive: !extension.isActive }
          : extension
      )
    );
  }

  // remove an extension from the list
  function handleRemove(id) {
    setExtensions((currentExtensions) =>
      currentExtensions.filter((extension) => extension.id !== id)
    );
  }

  return (
    <main className={`app ${theme}`}>
      <header className="site-header">
        <div className="header-logo">
          <img src="/assets/images/logo.svg" alt="Extensions" />
        </div>

        <button
          className="theme-button"
          onClick={handleThemeChange}
          aria-label="switch color theme"
          type="button"
        >
          <img
            src={
              theme === "dark"
                ? "/assets/images/icon-sun.svg"
                : "/assets/images/icon-moon.svg"
            }
            alt=""
          />
        </button>
      </header>

      <section className="extensions-section">
        <div className="page-heading">
          <h1 className="page-title">Extensions List</h1>

          <div className="filter-buttons">
            <Button
              label="All"
              isSelected={filter === "all"}
              onClick={() => handleFilterChange("all")}
            />

            <Button
              label="Active"
              isSelected={filter === "active"}
              onClick={() => handleFilterChange("active")}
            />

            <Button
              label="Inactive"
              isSelected={filter === "inactive"}
              onClick={() => handleFilterChange("inactive")}
            />
          </div>
        </div>

        <div className="extensions-grid">
          {filterExtensions().map((extension) => (
            <Card
              key={extension.id}
              extension={extension}
              onRemove={handleRemove}
              onToggle={handleToggle}
            />
          ))}
        </div>

        {filterExtensions().length === 0 && (
          <p className="empty-message">No extensions found.</p>
        )}
      </section>
    </main>
  );
}

export default Home;
