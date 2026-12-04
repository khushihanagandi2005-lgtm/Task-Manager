
function FilterBar({ filter, setFilter }) {
  const filters = [
    { label: "All Tasks", value: "all" },
    { label: "Pending", value: "pending" },
    { label: "Completed", value: "completed" },
  ];

  return (
    <div className="filter-bar" role="group" aria-label="Filter tasks">
      {filters.map((item) => (
        <button
          key={item.value}
          type="button"
          className={`filter-btn ${
            filter === item.value ? "active" : ""
          }`}
          onClick={() => setFilter(item.value)}
          aria-pressed={filter === item.value}
        >
          {item.label}
        </button>
      ))}
    </div>
  );
}

export default FilterBar;
