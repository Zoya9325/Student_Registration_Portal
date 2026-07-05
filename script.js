const form = document.getElementById("studentForm");
const studentList = document.getElementById("studentList");

// Load saved students from Local Storage
let students = JSON.parse(localStorage.getItem("students")) || [];

// Display students when page loads
displayStudents();

// Register Student
form.addEventListener("submit", function(event){

    event.preventDefault();

    const student = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        phone: document.getElementById("phone").value,
        gender: document.querySelector('input[name="gender"]:checked').value,
        course: document.getElementById("course").value,
        age: document.getElementById("age").value,
        address: document.getElementById("address").value
    };

    students.push(student);

    // Save to Local Storage
    localStorage.setItem("students", JSON.stringify(students));

    displayStudents();

    form.reset();
});

// Display Students
function displayStudents(){

    studentList.innerHTML = "";

    students.forEach(function(student, index){

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${student.name}</td>
            <td>${student.email}</td>
            <td>${student.phone}</td>
            <td>${student.gender}</td>
            <td>${student.course}</td>
            <td>${student.age}</td>
            <td>
                <button class="delete-btn" onclick="deleteStudent(${index})">
                    Delete
                </button>
            </td>
        `;

        studentList.appendChild(row);
    });
}

// Delete Student
function deleteStudent(index){

    students.splice(index, 1);

    localStorage.setItem("students", JSON.stringify(students));

    displayStudents();
}

// Logout
function logout(){

    localStorage.removeItem("studentLoggedIn");

    alert("Logged Out Successfully!");

    window.location.href = "login.html";
}