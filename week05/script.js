// แสดงข้อความใน  Console ดูว่าเชื่อมไฟล์ JavaScript ได้สำเร็จ
console.log("เชื่อมไฟล์ JavaScript สำเร็จ");

// ตัวแปรเก็บชื่อ FullName 
const fullName = "ฉัตรกัมพล หอมนวล";

// ประกาศตัวแปร FavSubjects เป็น Array เก็บรายวิชาที่สนใจ
const favoriteSubjects = ["HTML", "CSS", "JavaScript"];
let yearsOfStudy = 1;

// แสดงข้อความที่เก็บไว้ในตัวแปร
console.log(`ฉัตรกัมพล หอมนวล ${fullName} กำลังศึกษาปีที่ 2 ${yearsOfStudy}`);

//สร้างฟังก์ชั่นเกรดรับคะแนนทางพารามิเตอร์ ตรวจสอบคะแนและคำนวณเกรด
function getGrade(score) {
  if (score >= 80) {
    return "A";
  } else if (score >= 70) {
    return "B";
  } else if (score >= 60) {
    return "C";
  } else {
    return "F";
  }
}

//ทดลองเรียกใช้การคำนวณเกรด
console.log(getGrade(95)); // A
console.log(getGrade(65)); // C
console.log(getGrade(40)); // F


console.log(getGrade(80) === "A");
console.log(getGrade(79) === "B");
console.log(getGrade(70) === "B");
console.log(getGrade(69) === "C");
console.log(getGrade(60) === "C");
console.log(getGrade(59) === "F");

//ใช้ลูปวนซ้ำแสดงรายวิชาที่ชอบ แสดงลำดับรายวิชา i + 1 แสดงลำดับเริ่มจาก1
for (let i = 0; i < favoriteSubjects.length; i++) {
  console.log(`อันดับที่ ${i + 1}: ${favoriteSubjects[i]}`);
}