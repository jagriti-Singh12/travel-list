export function Stats({ items }) {
  if (!items.length)
    return (
      <footer className="stats">
        <em>Start packing your items!</em>
      </footer>
    );
  const packedItems = items.filter((item) => item.packed).length;
  const totalItems = items.length;
  const percentage = Math.round((packedItems / totalItems) * 100) || 0;
  return (
    <footer className="stats">
      <em>
        {percentage === 100
          ? "You got everything! Ready to go ✈️"
          : ` 💼 You have ${totalItems} items on your list, and you already packed ${packedItems} (${percentage}%) ready for your trip!`}
      </em>
    </footer>
  );
}
