📘 College Exam Seat Planner

A smart classroom allocation web application that efficiently assigns exam seats using an optimized greedy algorithm.

Live Demo:
🔗 https://69a01b6c5c9e547ee4202c61--incomparable-kheer-10d38d.netlify.app/

GitHub Repository:
🔗 https://github.com/Mohd-Shahid-49/college-exam-seat-planner

🚀 Project Overview

The College Exam Seat Planner is a React-based web application designed to allocate classrooms efficiently for examinations.

The system ensures:

Lower floors are prioritized first

Larger capacity rooms are selected first on the same floor

Minimum number of rooms are used

Proper handling of insufficient seat scenarios

The application implements an improved greedy allocation strategy to ensure optimal seat utilization.

🧠 Allocation Strategy (Logic Used)

The algorithm follows these rules:

Sort classrooms by:

Floor number (ascending → lower floors first)

Capacity (descending → larger rooms first on same floor)

Iteratively assign rooms until:

All students are allocated, or

Seats run out

Compute:

Total rooms used

Total seats allocated

Unused seats

If seats are insufficient, the system returns:

"Not enough seats available"

✨ Features

Add classrooms dynamically

Store:

Room ID

Capacity

Floor Number

Near Washroom flag

Display classroom list in table format

Optimized seat allocation logic

Error handling for invalid input

Failure handling when seats are insufficient

Fully responsive and clean UI

Live deployed production build

🛠 Tech Stack

Frontend:

React.js (Vite)

JavaScript (ES6+)

HTML5

CSS3

Version Control:

Git

GitHub

Deployment:

Netlify

📦 Installation & Setup (Run Locally)

Clone the repository:

git clone https://github.com/Mohd-Shahid-49/college-exam-seat-planner.git

Navigate into the project:

cd college-exam-seat-planner

Install dependencies:

npm install

Start development server:

npm run dev

Open in browser:

http://localhost:5173
🧪 Sample Test Case

Classrooms Added:

A1 → 60 → Floor 1

A2 → 40 → Floor 1

B1 → 50 → Floor 2

Total Students: 70

Expected Output:

Allocated Rooms: A1, A2

Total Rooms Used: 2

Total Seats Allocated: 100

Unused Seats: 30

📌 Assignment Compliance

✔ GitHub Repository
✔ Live Deployment URL
✔ README.md included
✔ Minimum 3 Git commits
✔ Optimized Greedy Algorithm
✔ Clean UI & Structured Code

👨‍💻 Author

Mohd Shahid
GitHub: https://github.com/Mohd-Shahid-49
