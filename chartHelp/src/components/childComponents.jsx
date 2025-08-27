function ChildComponent({ color, textColor }) {
  return (
    <p style={{ backgroundColor: color, padding: "10px", color: textColor }}>
      This is a child component with color:{color}
    </p>
  );
}

export default ChildComponent;
