const categories = ["All", "Education", "Water", "Health", "Environment", "Food"];

function CategoryChips({ selected, onSelect }) {
  return (
    <div 
    role="group" 
    aria-label="Categories" 
    className="mb-5 mt-4 flex flex-wrap gap-2.5">



      {categories.map((category) => { 
          const isSelected = selected === category;
 return (
          <button
            key={category}
            type="button"
            aria-pressed={isSelected}
            onClick={() => onSelect(category)}
            className={`rounded-full border px-[18px] py-2 transition ${
              isSelected
                ? "border-[#0b1325] bg-[#0b1325] text-white dark:border-[#a9cdbe] dark:bg-[#a9cdbe] dark:text-[#0b1325]"
                : "border-[#8FB0A0] bg-white text-[#0b1325] hover:bg-[#D3E5DC] dark:border-[#2A3A55] dark:bg-[#0b1325] dark:text-[#E9F1EC] dark:hover:bg-[#16233B]"
            }`}
          >
            {category}
        </button>
      );
     }) }
    </div>
  );
}

export default CategoryChips;