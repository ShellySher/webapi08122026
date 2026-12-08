// תרגיל 5: Callback על כל איבר במערך
function forEachItem(arr, cb) {
  for (let i = 0; i < arr.length; i++) {
    cb(arr[i]);
  }
}

// כפול 2
forEachItem([3, 6, 9], (item) => {
  console.log(item * 2);
});

// זוגי / אי-זוגי
forEachItem([3, 6, 9], (item) => {
  if (item % 2 === 0) {
    console.log(item + " זוגי");
  } else {
    console.log(item + " אי-זוגי");
  }
});
