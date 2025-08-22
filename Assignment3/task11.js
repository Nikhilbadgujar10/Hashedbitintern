let studentsData = {
    student1: {
        subject1: 44,
        subject2: 56,
        subject3: 87,
        subject4: 97,
        subject5: 37
    },
    student2: {
        subject1: 44,
        subject2: 56,
        subject3: 87,
        subject4: 97,
        subject5: 37
    },
    student3: {
        subject1: 44,
        subject2: 56,
        subject3: 87,
        subject4: 97,
        subject5: 37
    }
};

let result = Object.entries(studentsData).map(([student, subjects]) => {
    let marks = Object.values(subjects); // [44,56,87,97,37]
    let average = Math.floor(marks.reduce((a, b) => a + b, 0) / marks.length);
    return { [student]: { average } };
});

console.log(result);

