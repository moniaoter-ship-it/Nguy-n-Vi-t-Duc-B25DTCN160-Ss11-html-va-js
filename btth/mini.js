let students = [];

while (true) {
  let choice = prompt(`
===== STUDENT MANAGEMENT =====
1. Create Student
2. Read All Students
3. Filter Scholarship (GPA > 8)
4. Update Student
5. Delete Student
6. Compliance Verification
7. Academic Statistics
8. Data Normalization
0. Exit
Chọn chức năng:
`);

  switch (choice) {
+
    case "1":
      let id = prompt("Nhập ID:");

      let isExist = students.some(function(s) {
        return s.id === id;
      });

      if (isExist) {
        alert("ID đã tồn tại!");
        break;
      }

      let name = prompt("Nhập tên:");
      let age = Number(prompt("Nhập tuổi:"));
      let gpa = Number(prompt("Nhập GPA:"));
      let status = prompt("Nhập status (active/inactive):");

      let newStudent = {
        id: id,
        name: name,
        age: age,
        gpa: gpa,
        status: status
      };

      students.push(newStudent);
      alert("Thêm sinh viên thành công!");
      break;

    case "2":
      if (students.length === 0) {
        alert("Danh sách trống!");
      } else {
        console.log("===== DANH SÁCH SINH VIÊN =====");
        students.forEach(function(s) {
          console.log(
            "ID: " + s.id +
            " | Name: " + s.name +
            " | Age: " + s.age +
            " | GPA: " + s.gpa +
            " | Status: " + s.status
          );
        });
      }
      break;

    case "3":
      let scholarship = students.filter(function(s) {
        return s.gpa > 8;
      });

      console.log("===== DANH SÁCH HỌC BỔNG =====");
      console.log(scholarship);
      break;

    case "4":
      let updateId = prompt("Nhập ID cần cập nhật:");

      let student = students.find(function(s) {
        return s.id === updateId;
      });

      if (student) {
        student.name = prompt("Nhập tên mới:");
        student.gpa = Number(prompt("Nhập GPA mới:"));
        alert("Cập nhật thành công!");
      } else {
        alert("Không tìm thấy sinh viên!");
      }
      break;

    case "5":
      let deleteId = prompt("Nhập ID cần xóa:");

      let index = students.findIndex(function(s) {
        return s.id === deleteId;
      });

      if (index !== -1) {
        students.splice(index, 1);
        alert("Xóa thành công!");
      } else {
        alert("Không tìm thấy ID!");
      }
      break;

    case "6":
      let hasUnder18 = students.some(function(s) {
        return s.age < 18;
      });

      let allActive = students.every(function(s) {
        return s.status === "active";
      });

      console.log("Có sinh viên dưới 18:", hasUnder18);
      console.log("Tất cả đều active:", allActive);
      break;

    case "7":
      if (students.length === 0) {
        alert("Danh sách trống!");
      } else {
        let total = students.reduce(function(sum, s) {
          return sum + s.gpa;
        }, 0);

        let avg = total / students.length;
        console.log("GPA trung bình:", avg.toFixed(2));
      }
      break;

    case "8":
      let normalized = students.map(function(s) {
        return {
          id: s.id,
          name: s.name.toUpperCase(),
          age: s.age,
          gpa: s.gpa,
          status: s.status
        };
      });

      console.log("===== SAU CHUẨN HÓA =====");
      console.log(normalized);
      break;

    case "0":
      alert("Thoát chương trình!");
      break;

    default:
      alert("Lựa chọn không hợp lệ!");
  }

  if (choice === "0") break;
}