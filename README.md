# Student Enrollment Form

A Student Enrollment Form created using HTML, CSS, Bootstrap and JavaScript.

## Project Features

- Roll No is used as the primary key.
- User can enter Roll No and press Enter.
- If Roll No is new, the Save button is enabled.
- If Roll No already exists, student details are displayed.
- Existing student details can be updated.
- Empty fields are not allowed.
- Reset button clears the form.
- Form has animations and responsive design.
- Student data is stored using browser localStorage.

## Input Fields

- Roll No
- Full Name
- Class
- Birth Date
- Address
- Enrollment Date

## Technologies Used

- HTML
- CSS
- Bootstrap 5
- JavaScript
- localStorage

## How to Run the Project

1. Download or clone this project.
2. Open the project folder in VS Code.
3. Open `index.html`.
4. Right-click and select **Open with Live Server**.
5. Enter Roll No and press Enter.
6. Fill student details.
7. Click Save for a new student.
8. Enter the same Roll No again to update the student details.

## Project Workflow

1. On page load, only Roll No field is enabled.
2. User enters Roll No.
3. If Roll No does not exist, the form allows Save.
4. If Roll No exists, the form loads saved student data.
5. User can update the existing student details.
6. Reset clears all fields and focuses on Roll No.

## Note

This project uses browser localStorage for storing student data.  
It can later be connected to JSONPowerDB for a real online database.