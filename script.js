const rollNo = document.getElementById("rollNo");
const fullName = document.getElementById("fullName");
const studentClass = document.getElementById("studentClass");
const birthDate = document.getElementById("birthDate");
const address = document.getElementById("address");
const enrollmentDate = document.getElementById("enrollmentDate");

const saveBtn = document.getElementById("saveBtn");
const updateBtn = document.getElementById("updateBtn");
const resetBtn = document.getElementById("resetBtn");

let currentRollNo = "";

/* Disable all fields except Roll No */
function disableFields() {
  fullName.disabled = true;
  studentClass.disabled = true;
  birthDate.disabled = true;
  address.disabled = true;
  enrollmentDate.disabled = true;
}

/* Enable all fields except Roll No */
function enableFields() {
  fullName.disabled = false;
  studentClass.disabled = false;
  birthDate.disabled = false;
  address.disabled = false;
  enrollmentDate.disabled = false;
}

/* Reset form */
function resetForm() {
  document.getElementById("studentForm").reset();

  currentRollNo = "";

  rollNo.disabled = false;
  rollNo.readOnly = false;

  disableFields();

  saveBtn.disabled = true;
  updateBtn.disabled = true;
  resetBtn.disabled = true;

  rollNo.focus();
}

/* Validate fields */
function validateForm() {
  if (rollNo.value.trim() === "") {
    alert("Enter Roll No");
    rollNo.focus();
    return false;
  }

  if (fullName.value.trim() === "") {
    alert("Enter Full Name");
    fullName.focus();
    return false;
  }

  if (studentClass.value.trim() === "") {
    alert("Enter Class");
    studentClass.focus();
    return false;
  }

  if (birthDate.value === "") {
    alert("Select Birth Date");
    birthDate.focus();
    return false;
  }

  if (address.value.trim() === "") {
    alert("Enter Address");
    address.focus();
    return false;
  }

  if (enrollmentDate.value === "") {
    alert("Select Enrollment Date");
    enrollmentDate.focus();
    return false;
  }

  return true;
}

/* Get form data */
function getStudentData() {
  return {
    fullName: fullName.value.trim(),
    studentClass: studentClass.value.trim(),
    birthDate: birthDate.value,
    address: address.value.trim(),
    enrollmentDate: enrollmentDate.value
  };
}

/* Check Roll No */
function checkRollNo() {
  const roll = rollNo.value.trim();

  if (roll === "") {
    return;
  }

  const savedStudent = localStorage.getItem("student_" + roll);

  /* New Student */
  if (savedStudent === null) {
    currentRollNo = roll;

    enableFields();

    saveBtn.disabled = false;
    updateBtn.disabled = true;
    resetBtn.disabled = false;

    fullName.focus();
  }

  /* Existing Student */
  else {
    const student = JSON.parse(savedStudent);

    currentRollNo = roll;

    fullName.value = student.fullName;
    studentClass.value = student.studentClass;
    birthDate.value = student.birthDate;
    address.value = student.address;
    enrollmentDate.value = student.enrollmentDate;

    rollNo.readOnly = true;

    enableFields();

    saveBtn.disabled = true;
    updateBtn.disabled = false;
    resetBtn.disabled = false;

    fullName.focus();
  }
}

/* Press Enter after Roll No */
rollNo.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    event.preventDefault();
    checkRollNo();
  }
});

/* Click outside Roll No */
rollNo.addEventListener("blur", function () {
  checkRollNo();
});

/* Save new student */
saveBtn.addEventListener("click", function () {
  if (!validateForm()) {
    return;
  }

  const student = getStudentData();

  localStorage.setItem(
    "student_" + currentRollNo,
    JSON.stringify(student)
  );

  showMessage("Student saved successfully!", "success");

  setTimeout(function () {
    resetForm();
  }, 1000);
});

/* Update existing student */
updateBtn.addEventListener("click", function () {
  if (!validateForm()) {
    return;
  }

  const student = getStudentData();

  localStorage.setItem(
    "student_" + currentRollNo,
    JSON.stringify(student)
  );

  showMessage("Student updated successfully!", "update");

  setTimeout(function () {
    resetForm();
  }, 1000);
});

/* Reset */
resetBtn.addEventListener("click", function () {
  resetForm();
});

/* Success / Update notification */
function showMessage(message, type) {
  const oldMessage = document.querySelector(".custom-message");

  if (oldMessage) {
    oldMessage.remove();
  }

  const messageBox = document.createElement("div");

  messageBox.className = "custom-message " + type;

  if (type === "success") {
    messageBox.innerHTML = "✓ " + message;
  } else {
    messageBox.innerHTML = "↻ " + message;
  }

  document.body.appendChild(messageBox);

  setTimeout(function () {
    messageBox.classList.add("hide-message");
  }, 2500);

  setTimeout(function () {
    messageBox.remove();
  }, 3000);
}

/* Page load */
window.onload = function () {
  resetForm();
};