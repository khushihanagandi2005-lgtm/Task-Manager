function FilterBar({ filter, setFilter }) {
  const filters = ["all", "pending", "completed"];

  return (
    <div className="filter-bar">
      {filters.map((item) => (
        <button
          key={item}
          className={filter === item ? "active" : ""}
          onClick={() => setFilter(item)}
        >
          {item.toUpperCase()}
        </button>
      ))}
    </div>
  );
}

export default FilterBar;