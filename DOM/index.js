function Cap(text) {
  return text
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase() + word.slice("1"))
    .join();
}

pau = "How can mirrors be real if our eyes aren't real";
