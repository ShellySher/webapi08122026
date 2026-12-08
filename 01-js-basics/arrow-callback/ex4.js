// תרגיל 4: פונקציית חזרה (Callback) – חישוב מע"מ
function calcVat(price, cb) {
  let vatRate = 1.18;
  let total = price * vatRate;
  cb(total);
}

calcVat(100, (x) => {
  console.log('המחיר כולל מע"מ הוא: ' + x);
});

calcVat(100, (x) => {
  console.log(x);
});
