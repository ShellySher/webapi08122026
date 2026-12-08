// תרגיל הגשה 21.10.2026 – מחשבון כרטיס כניסה (משתנים ותנאים)

const age = 25;
const isStudent = true;
const day = "Friday";
let price = 0;

// סעיף א – מחיר בסיס לפי גיל
if (age < 5) {
  price = 0; // חינם
} else if (age >= 5 && age <= 17) {
  price = 30;
} else if (age >= 18 && age <= 64) {
  price = 60;
} else {
  price = 40; // גיל 65 ומעלה
}

// סעיף ב – הנחת סטודנט: 20% אם סטודנט וגם גיל 18 ומעלה
if (isStudent === true && age >= 18) {
  price = price * 0.8;
}

// סעיף ג – תוספת סוף שבוע: 10 ₪ בשבת או בראשון
if (day === "Saturday" || day === "Sunday") {
  price = price + 10;
}

// סעיף ד – הדפסת סיכום בשורה אחת
console.log(
  `Age: ${age} | Student: ${isStudent ? "yes" : "no"} | Day: ${day} | Price: ${price} ₪`
);

// סעיף ה – הודעה לפי המחיר
if (price === 0) {
  console.log("Free entry!");
} else if (price < 40) {
  console.log("Cheap ticket");
} else {
  console.log("Full price");
}
