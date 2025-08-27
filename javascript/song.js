function song() {
  var count = 99;
  while (count >= 0) {
    if (count > 1) {
      console.log(
        `${count}  bottles of beers on the wall,${count} bottles of beers. Take one down and pass it around, ${
          count - 1
        }bottles of beers. `
      );
    } else if (count === 1) {
      console.log(
        count +
          "bottle of beer on the wall," +
          count +
          "bottle of beer.Take one down and pass it around,no more bottles of beer on the wall"
      );
    } else {
      console.log(
        "No more bottles of beer on the wall, no more bottles of beer. Go to the store and buy some more, 99 bottles of beer on the wall."
      );
    }
    count--;
  }
}

song();
