const categories = ["All", "Education", "Water", "Health", "Environment", "Food"];

function CategoryChips({ selected, onSelect }) {
  return (
    <div role="group" aria-label="Categories">
      {categories.map((category) => (
        <button
          key={category}
          type="button"
          aria-pressed={selected === category}
          onClick={() => onSelect(category)}
        >
          {category}
        </button>
      ))}
    </div>
  );
}

export default CategoryChips;