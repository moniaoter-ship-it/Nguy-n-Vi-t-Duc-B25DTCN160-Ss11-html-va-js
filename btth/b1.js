let students = [
  { id: 1, name: "Nguyễn Văn A", score: 8.5, gender: "Nam" },
  { id: 2, name: "Trần Thị B", score: 4.2, gender: "Nữ" },
  { id: 3, name: "Lê Văn C", score: 9.0, gender: "Nam" },
  { id: 4, name: "Phạm Thị D", score: 5.5, gender: "Nữ" },
  { id: 5, name: "Hoàng Văn E", score: 3.8, gender: "Nam" }
];

function studentGood(arr) {
  let kq = [];

  for (let i = 0; i < arr.length; i++) {
    if (arr[i].score >= 8) {
      kq.push(arr[i]);
    }
  }

  return kq;
}

console.table("Sinh viên xuất sắc:");
console.log(studentGood(students));

function check(arr) {
  let co = false;

  for (let i = 0; i < arr.length; i++) {
    if (arr[i].score < 4) {
      co = true;
    }
  }

  if (co) {
    console.table("Có sinh viên yếu");
  } else {
    console.log("Không có sinh viên yếu");
  }
}

check(students);


function show(arr) {
  let list = [];

  for (let i = 0; i < arr.length; i++) {
    let s = "Tên: " + arr[i].name + " - Điểm: " + arr[i].score;
    list.push(s);
  }

  return list;
}

console.table("Danh sách hiển thị:");
console.log(show(students));