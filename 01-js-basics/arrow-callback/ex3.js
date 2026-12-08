// תרגיל 3: העברת פונקציה כפרמטר
function doMath(whatToDo, x, y) {
  whatToDo(x, y);
}

// א. סכום – פונקציה אנונימית
doMath(function (a, b) {
  console.log(a + b);
}, 12, 3);

// ב. חילוק – פונקציה אנונימית
doMath(function (a, b) {
  console.log(a / b);
}, 12, 3);

// ג. המספר הגדול – פונקציית חץ
doMath((a, b) => {
  if (a > b) {
    console.log(a);
  } else {
    console.log(b);
  }
}, 12, 3);
