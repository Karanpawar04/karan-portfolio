


import { auth, db } from "./firebase.js";



import { createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/13.5.0/firebase-auth.js";



import { doc, setDoc, getDoc } from "https://www.gstatic.com/firebasejs/13.5.0/firebase-firestore.js";


let tasks = [];

 async function saveTasks() {
    if (!currentStudent) return;

    const tasksRef = doc(db, "users", currentStudent.uid, "data", "tasks");

    await setDoc(tasksRef, {
        tasks: tasks
    });
}





function displayTasks() {

    let taskList = document.getElementById("taskList");

    taskList.innerHTML = "";

    tasks.forEach(function(task, index) {

        let li = document.createElement("li");

        let checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;

        checkbox.onchange = async () => {
            tasks[index].completed = checkbox.checked;
             await saveTasks();
            displayTasks();
        };

        let span = document.createElement("span");
        span.textContent = task.text;

        if (task.completed) {
            span.style.textDecoration = "line-through";
        }

        let deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";

        deleteBtn.onclick = async () => {
            tasks.splice(index, 1);
             await saveTasks();
            displayTasks();
        };

        li.appendChild(checkbox);
        li.appendChild(span);
        li.appendChild(deleteBtn);

        taskList.appendChild(li);

    });
}

async function addTask() {

    let input = document.getElementById("taskInput");
    let task = input.value.trim();

    if (task === "") {
        alert("Please enter a task!");
        return;
    }

    tasks.push({
        text: task,
        completed: false
    });

      await saveTasks();

    input.value = "";

    displayTasks();
}


let assignments = JSON.parse(
    localStorage.getItem("assignments")
) || [];

let studySessions = []; 
function displayAssignments() {

    let list = document.getElementById("assignmentList");
    if (!list) return;

    list.innerHTML = "";

    assignments.forEach(function(item, index) {

        let div = document.createElement("div");

        let title = document.createElement("h3");
        title.textContent = item.name;

        let date = document.createElement("p");
        date.textContent = "Deadline: " + item.date;

        let status = document.createElement("p");
        status.textContent = item.completed
            ? "Completed"
            : "Pending";

        let completeBtn = document.createElement("button");
        completeBtn.textContent = item.completed
            ? "Undo"
            : "Mark Complete";

        completeBtn.onclick = function() {
            assignments[index].completed =
                !assignments[index].completed;

            saveAssignments();
        };

        let deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";

        deleteBtn.onclick = function() {
            assignments.splice(index, 1);
            saveAssignments();
        };

        div.appendChild(title);
        div.appendChild(date);
        div.appendChild(status);
        div.appendChild(completeBtn);
        div.appendChild(deleteBtn);

        list.appendChild(div);
    });
}

  async function addAssignment() {

    let name = document.getElementById(
        "assignmentName"
    ).value.trim();

    let date = document.getElementById(
        "assignmentDate"
    ).value;

    if (name === "" || date === "") {
        alert("Enter assignment name and date!");
        return;
    }

    assignments.push({
        name: name,
        date: date,
        completed: false
    });

    await saveAssignments();

    document.getElementById("assignmentName").value = "";
    document.getElementById("assignmentDate").value = "";
}

async function saveAssignments() {

    if (!currentStudent) return;

    const assignmentsRef = doc(
        db,
        "users",
        currentStudent.uid,
        "data",
        "assignments"
    );

    await setDoc(assignmentsRef, {
        assignments: assignments
    });

    displayAssignments();
}

function displayStudySessions() {

    let list = document.getElementById("studyList");

    list.innerHTML = "";

    studySessions.forEach(function(session, index) {

        let div = document.createElement("div");

        let title = document.createElement("h3");
        title.textContent = session.subject;

        let date = document.createElement("p");
        date.textContent = "Date: " + session.date;

        let time = document.createElement("p");
        time.textContent = "Time: " + session.time;

        let btn = document.createElement("button");
        btn.textContent = "Delete";

        btn.onclick = async () => {
            studySessions.splice(index, 1);
             await saveStudySessions();
        };

        div.appendChild(title);
        div.appendChild(date);
        div.appendChild(time);
        div.appendChild(btn);

        list.appendChild(div);
    });
}

async function addStudySession() {

    let subject = document.getElementById("studySubject").value.trim();

    let date = document.getElementById("studyDate").value;

    let time = document.getElementById("studyTime").value;

    if (subject === "" || date === "" || time === "") {
        alert("Please fill all details!");
        return;
    }

    studySessions.push({
        subject: subject,
        date: date,
        time: time
    });

    await saveStudySessions();

    document.getElementById("studySubject").value = "";
    document.getElementById("studyDate").value = "";
    document.getElementById("studyTime").value = "";

}


async function saveStudySessions() {

    if (!currentStudent) return;

    const studyRef = doc(
        db,
        "users",
        currentStudent.uid,
        "data",
        "studySessions"
    );

    await setDoc(studyRef, {
        studySessions: studySessions
    });

    displayStudySessions();
}


function updateDashboard() {

    let now = new Date();

    let hours = now.getHours();
    let minutes = now.getMinutes();
    let seconds = now.getSeconds();

    let time = now.toLocaleTimeString();

    let date = now.toLocaleDateString("en-IN", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"
    });

    document.getElementById("clock").textContent = time;

    document.getElementById("todayDate").textContent = date;

    let greeting = "Welcome Back!";

    if (hours < 12) {
        greeting = "Good Morning!";
    }
    else if (hours < 17) {
        greeting = "Good Afternoon!";
    }
    else {
        greeting = "Good Evening!";
    }

    document.getElementById("welcomeMessage").textContent =
        greeting;
}

updateDashboard();

setInterval(updateDashboard, 1000);
displayTasks();
let attendance = JSON.parse(
    localStorage.getItem("attendance")
) || {
    present: 0,
    absent: 0
};

function updateAttendance() {

    let total = attendance.present + attendance.absent;

    let percentage = total === 0
        ? 0
        : Math.round((attendance.present / total) * 100);

    document.getElementById("attendancePercentage").innerText =
        percentage + "%";

    document.getElementById("presentCount").innerText =
        attendance.present;

    document.getElementById("absentCount").innerText =
        attendance.absent;

    document.getElementById("totalCount").innerText = total;

    localStorage.setItem("attendance", JSON.stringify(attendance));
}

function markAttendance(status) {
    attendance[status]++;
    updateAttendance();
}

function resetAttendance() {
    if (confirm("Are you sure you want to reset attendance?")) {
        attendance = { present: 0, absent: 0 };
        updateAttendance();
    }
}

updateAttendance();
function calculateCGPA() {

    let s1 = parseFloat(document.getElementById("sgpa1").value);
    let s2 = parseFloat(document.getElementById("sgpa2").value);

    if (
        isNaN(s1) || isNaN(s2) ||
        s1 < 0 || s1 > 10 ||
        s2 < 0 || s2 > 10
    ) {
        alert("Please enter valid SGPA between 0 and 10");
        return;
    }

    let cgpa = (s1 + s2) / 2;

    document.getElementById("cgpaResult").innerText =
        "Your CGPA: " + cgpa.toFixed(2);
}
let timerSeconds = 25 * 60;
let timerInterval = null;

function updateTimerDisplay() {
    let minutes = Math.floor(timerSeconds / 60);
    let seconds = timerSeconds % 60;

    document.getElementById("timerDisplay").innerText =
        String(minutes).padStart(2, "0") + ":" +
        String(seconds).padStart(2, "0");
}

function startTimer() {
    if (timerInterval !== null) return;

    timerInterval = setInterval(function() {
        if (timerSeconds > 0) {
            timerSeconds--;
            updateTimerDisplay();
        } else {
            clearInterval(timerInterval);
            timerInterval = null;

            let sessions = Number(localStorage.getItem("studySessions"));
            sessions++;
            localStorage.setItem("studySessions", sessions);

            updateAnalytics();
            alert("Study session completed! Great work!");
        } // <-- Closes the 'else' block
    }, 1000); // <-- Closes 'setInterval' (1000ms = 1 second)
} // <-- Closes 'startTimer'


function pauseTimer() {
    clearInterval(timerInterval);
    timerInterval = null;
}

function resetTimer() {
    pauseTimer();
    timerSeconds = 25 * 60;
    updateTimerDisplay();
}

function setTimer(minutes) {
    pauseTimer();
    timerSeconds = minutes * 60;
    updateTimerDisplay();
}

updateTimerDisplay();
function updateAnalytics() {

    // Tasks
    let completed = tasks.filter(task => task.completed).length;
    let pending = tasks.length - completed;

    document.getElementById("completedTasks").innerText = completed;
    document.getElementById("pendingTasks").innerText = pending;

    // Attendance
    let total = attendance.present + attendance.absent;

    let percentage = total === 0
        ? 0
        : Math.round((attendance.present / total) * 100);

    document.getElementById("analyticsAttendance").innerText =
        percentage + "%";

    // Study sessions
    let sessions = Number(localStorage.getItem("studySessions")) || 0;

    document.getElementById("studySessions").innerText = sessions;
}

updateAnalytics();
function updateWeeklyChart() {

    let weeklyData = JSON.parse(
        localStorage.getItem("weeklyStudy") || "{}"
    );

    let days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

    let today = new Date().getDay();
    let mondayOffset = today === 0 ? -6 : 1 - today;

    let monday = new Date();
    monday.setDate(monday.getDate() + mondayOffset);

    let chart = document.getElementById("weeklyChart");
    chart.innerHTML = "";

    let values = [];

    days.forEach((day, index) => {
        let date = new Date(monday);
        date.setDate(monday.getDate() + index);

        let key = date.toISOString().slice(0, 10);
        let count = weeklyData[key] || 0;

        values.push(count);
    });

    let max = Math.max(...values, 1);

    days.forEach((day, index) => {
        let count = values[index];

        chart.innerHTML += `
            <div class="chart-row">
                <span class="chart-day">${day}</span>
                <div class="chart-bar"
                    style="width:${(count / max) * 65}%">
                </div>
                <span class="chart-count">${count}</span>
            </div>
        `;
    });
}

updateWeeklyChart();
const quotes = [
    "Success starts with self-discipline.",
    "Small progress is still progress.",
    "Dream big. Work hard. Stay focused.",
    "Your future is created by what you do today.",
    "Don't stop until you are proud.",
    "Consistency beats motivation.",
    "Learn something new every day."
];

let today = new Date().toDateString();
let quoteIndex = Math.floor(new Date().getTime() / 86400000) % quotes.length;

document.getElementById("dailyQuote").innerText = quotes[quoteIndex];


// Make existing dashboard functions available to HTML buttons
window.addTask = addTask;
window.addAssignment = addAssignment;
window.addStudySession = addStudySession;
window.markAttendance = markAttendance;
window.resetAttendance = resetAttendance;
window.calculateCGPA = calculateCGPA;
window.startTimer = startTimer;
window.pauseTimer = pauseTimer;
window.resetTimer = resetTimer;
window.setTimer = setTimer;

// Show dashboard after successful login
function showDashboard() {
    document.getElementById("authScreen").style.display = "none";
    document.getElementById("studentDashboard").style.display = "block";
}

// Show login screen when no student is logged in
function showLogin() {
    document.getElementById("authScreen").style.display = "block";
    document.getElementById("studentDashboard").style.display = "none";
}

// Create student account
document.getElementById("registerBtn").addEventListener("click", async function() {
   alert("Create Account button Clicked");
   
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;

    const fullName = document.getElementById("fullName").value.trim();
    const college = document.getElementById("college").value.trim();
    const branch = document.getElementById("branch").value.trim();
    const year = document.getElementById("year").value.trim();
    const skills = document.getElementById("skills").value
        .split(",")
        .map(skill => skill.trim())
        .filter(skill => skill !== "");

    const message = document.getElementById("authMessage");

    if (!email || !password || !fullName || !college || !branch || !year) {
        message.textContent = "Please fill all required details.";
        return;
    }

    try {
        const result = await createUserWithEmailAndPassword(
            auth, email, password
        );

        await setDoc(
            doc(db, "users", result.user.uid, "profile", "main"),
            {
                email: email,
                fullName: fullName,
                college: college,
                branch: branch,
                year: year,
                skills: skills
            }
        );

        message.textContent = "Account created successfully!";
    } catch (error) {
        message.textContent = error.message;
    }
});

// Student login
document.getElementById("loginBtn").addEventListener("click", async function() {
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;
    const message = document.getElementById("authMessage");

    try {
        await signInWithEmailAndPassword(auth, email, password);
        message.textContent = "Login successful!";
    } catch (error) {
        message.textContent = error.message;
    }
});

// Keep the student logged in when the page is reopened
onAuthStateChanged(auth, async function(user) {

    if (user) {

        showDashboard();

        try {

            await loadStudentProfile(user);

            await loadPersonalTimetable(user);

            await loadStudentTasks(user);

            await loadStudentAssignments(user);

            await loadStudySessions(user);

        } catch (error) {

            console.error("Profile loading error:", error);

            alert("Could not load your profile or student data.");

        }

    } else {

        showLogin();

    }

});
async function loadStudentProfile(user) {
    const profileRef = doc(db, "users", user.uid, "profile", "main");
    const profileSnap = await getDoc(profileRef);

    if (!profileSnap.exists()) {
        alert("Student profile not found.");
        return;
    }

    const student = profileSnap.data();

    document.getElementById("profileName").textContent =
        student.fullName || "Student Name";

    document.getElementById("profileYear").textContent =
        student.year || "";

    document.getElementById("profileCollege").textContent =
        student.college || "";

    document.getElementById("profileBranch").textContent =
        student.branch || "";

    const skillsContainer = document.getElementById("profileSkills");
    skillsContainer.innerHTML = "";

    (student.skills || []).forEach(function(skill) {
        const span = document.createElement("span");
        span.textContent = skill;
        skillsContainer.appendChild(span);
    });
}
async function logoutStudent() {
    try {
        await signOut(auth);
    } catch (error) {
        alert(error.message);
    }
}

window.logoutStudent = logoutStudent;
let currentStudent = null;
let personalClasses = [];

async function loadPersonalTimetable(user) {
    currentStudent = user;

    const timetableRef = doc(
        db, "users", user.uid, "data", "timetable"
    );

    const timetableSnap = await getDoc(timetableRef);

    personalClasses = timetableSnap.exists()
        ? timetableSnap.data().classes || []
        : [];

    displayPersonalTimetable();
}
async function loadStudentTasks(user) {
    currentStudent = user;

    const tasksRef = doc(db, "users", user.uid, "data", "tasks");
    const tasksSnap = await getDoc(tasksRef);

    tasks = tasksSnap.exists()
        ? tasksSnap.data().tasks || []
        : [];

    displayTasks();
}
async function loadStudentAssignments(user) {

    currentStudent = user;

    const assignmentsRef = doc(
        db,
        "users",
        user.uid,
        "data",
        "assignments"
    );

    const assignmentsSnap = await getDoc(assignmentsRef);

    assignments = assignmentsSnap.exists()
        ? assignmentsSnap.data().assignments || []
        : [];

    displayAssignments();
}

async function loadStudySessions(user) {

    currentStudent = user;

    const studyRef = doc(
        db,
        "users",
        user.uid,
        "data",
        "studySessions"
    );

    const studySnap = await getDoc(studyRef);

    studySessions = studySnap.exists()
        ? studySnap.data().studySessions || []
        : [];

    displayStudySessions();
}
async function savePersonalTimetable() {
    if (!currentStudent) return;

    const timetableRef = doc(
        db, "users", currentStudent.uid, "data", "timetable"
    );

    await setDoc(timetableRef, {
        classes: personalClasses
    });

    displayPersonalTimetable();
}

function displayPersonalTimetable() {
    const container = document.getElementById("myTimetable");
    container.innerHTML = "";

    const days = [
        "Monday", "Tuesday", "Wednesday", "Thursday",
        "Friday", "Saturday", "Sunday"
    ];

    days.forEach(function(day) {
        const heading = document.createElement("h3");
        heading.textContent = day;
        container.appendChild(heading);

        const dayClasses = personalClasses
            .filter(item => item.day === day)
            .sort((a, b) => a.start.localeCompare(b.start));

        if (dayClasses.length === 0) {
            const empty = document.createElement("p");
            empty.textContent = "No classes added.";
            container.appendChild(empty);
        }

        dayClasses.forEach(function(item) {
            const div = document.createElement("div");

            const details = document.createElement("p");
            details.textContent =
                item.subject + " | " + item.start + " - " + item.end;

            const editBtn = document.createElement("button");
            editBtn.textContent = "Edit";

            editBtn.onclick = async function() {
                const newSubject = prompt("Enter subject name:", item.subject);
                if (newSubject === null || !newSubject.trim()) return;

                const newStart = prompt("Enter start time (HH:MM):", item.start);
                if (newStart === null) return;

                const newEnd = prompt("Enter end time (HH:MM):", item.end);
                if (newEnd === null) return;

                if (newEnd <= newStart) {
                    alert("End time must be after start time.");
                    return;
                }

                item.subject = newSubject.trim();
                item.start = newStart;
                item.end = newEnd;

                try {
                    await savePersonalTimetable();
                } catch (error) {
                    alert("Could not save changes: " + error.message);
                }
            };

            const deleteBtn = document.createElement("button");
            deleteBtn.textContent = "Delete";

            deleteBtn.onclick = async function() {
                if (!confirm("Delete this class?")) return;

                personalClasses = personalClasses.filter(
                    entry => entry.id !== item.id
                );

                try {
                    await savePersonalTimetable();
                } catch (error) {
                    alert("Could not delete class: " + error.message);
                }
            };

            div.appendChild(details);
            div.appendChild(editBtn);
            div.appendChild(deleteBtn);
            container.appendChild(div);
        });
    });
}

async function addTimetableClass() {
    if (!currentStudent) {
        alert("Please log in first.");
        return;
    }

    const subject = document.getElementById("subjectName").value.trim();
    const day = document.getElementById("classDay").value;
    const start = document.getElementById("startTime").value;
    const end = document.getElementById("endTime").value;

    if (!subject || !start || !end) {
        alert("Please fill in all timetable details.");
        return;
    }

    if (end <= start) {
        alert("End time must be after start time.");
        return;
    }

    personalClasses.push({
        id: Date.now().toString(),
        subject: subject,
        day: day,
        start: start,
        end: end
    });

    try {
        await savePersonalTimetable();

        document.getElementById("subjectName").value = "";
        document.getElementById("startTime").value = "";
        document.getElementById("endTime").value = "";

        alert("Class saved successfully!");
    } catch (error) {
        alert("Could not save class: " + error.message);
    }
}

window.addTimetableClass = addTimetableClass;

// Student Login
document.getElementById("loginBtn").addEventListener("click", async function() {

    alert("Login button Clicked");
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;
    const message = document.getElementById("authMessage");

    if (!email || !password) {
        message.textContent = "Enter email and password.";
        return;
    }

    try {
        await signInWithEmailAndPassword(auth, email, password);
        message.textContent = "Login successful!";
    } catch (error) {
        message.textContent = error.message;
    }

});