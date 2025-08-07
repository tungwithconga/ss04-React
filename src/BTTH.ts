type Subject = {
    subjectName: string;
    score: number | string;
}
type Student = {
    name: string;
    age: number;
    subjects: Subject[];
}
let students: Student[] = [];
//B2 xây dựng các hàm
//Thêm mới
function addStudent(student:Student):void{
    students.push(student);
}
function updateStudent(name:string,newName:string,newAge:string):void{
    //Tìm đến sinh viên cần cập nhật
    students.find((student) => {
        student.name === name;
        if (student) {
            student.name = newName;
            student.age = parseInt(newAge);
        }else{
            console.log("Sinh viên không tồn tại");
        }
    }) 
    //Ghi đề thông tin
}
function deleteStudent(name:string):void{
    //Tìm đến sinh viên cần xóa
    let deleteIndex = students.findIndex((student) => student.name === name);
    if (deleteIndex !== -1) {
        students.splice(deleteIndex, 1);
    }else{
        console.log("Sinh viên không tồn tại");
    }
    //Xóa sinh viên
    console.log(`Đã xóa sinh viên: ${name}`);
}
