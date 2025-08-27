function ChildComponentsText({ updateText }) {
  return (
    <div>
      <h3>This is a child component</h3>

      <input
        type="text"
        placeholder="type here..."
        onChange={(e) => updateText(e.target.value)}
      />
    </div>
  );
}

export default ChildComponentsText;
