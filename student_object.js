//array of Objects containing student information
const students = [
  { id: 1, name: "Emmanuel", age: 25, grade: [90, 85, 92] },
  { id: 2, name: "Sarah", age: 22, grade: [88, 90, 91] },
  { id: 3, name: "Michael", age: 24, grade: [85, 87, 89] },
  { id: 4, name: "Emily", age: 23, grade: [92, 94, 96] },
  { id: 5, name: "David", age: 26, grade: [20, 8, 84] },
];
let sum = 0;
const calculateAverage = (grades) => {
  sum = 0;
  grades.forEach((grade) => {
    sum += grade;
  });
  //  console.log(sum);
  return (sum / grades.length).toFixed(2);
};

const studentsWithAverage = students.map((student, index) => {
  return {
    ...student,
    average: calculateAverage(students[index].grade),
  };
});

console.log(studentsWithAverage);

const getPassingStudents = (students) => {
  return students.filter((student) => student.average >= 60);
};

console.log(getPassingStudents(studentsWithAverage));

const processStudents = (students, callback) => {
  return callback(students);
};

const addLetterGrade = (students) =>
  students.map((student, index) => {
    if (student.average >= 90) {
      student.letterGrade = "A";
    } else if (student.average >= 80) {
      student.letterGrade = "B";
    } else if (student.average >= 70) {
      student.letterGrade = "C";
    } else if (student.average >= 60) {
      student.letterGrade = "D";
    } else {
      student.letterGrade = "F";
    }
    return student;
  });
const studentsWithGrades = processStudents(studentsWithAverage, addLetterGrade);
console.log(studentsWithGrades);

const addStatus = (student) =>
  student.map((student, index) => {
    if (student.average >= 60) {
      student.status = "Passed";
    } else {
      student.status = "Failed";
    }
    return student;
  });
const studentsWithStatus = processStudents(studentsWithAverage, addStatus);
console.log(studentsWithStatus);

const findStudentById = (students, id) =>
  students.find((student) => student.id === id) ?? null;

console.log(findStudentById(studentsWithStatus, 30));
