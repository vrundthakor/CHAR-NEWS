// Sample JSON data (can be fetched from API or external file as well)
const data = {
  events: [
    { id: 1, name: "Science Fair", date: "2025-08-10", location: "Auditorium" },
    { id: 2, name: "Sports Day", date: "2025-08-20", location: "Playground" },
    { id: 3, name: "Cultural Fest", date: "2025-09-05", location: "Main Hall" }
  ],
  students: [
    { id: "24DCS137", name: "Vrund", class: "College - 3rd year", age: 18 },
    { id: "24DCS130", name: "North Dhruv", class: "College - 3rd year", age: 11 },
    { id: "24DCS128", name: "South Dhruv", class: "College - 3rd year", age: 19 }
  ]
};

function renderEvents(events) {
  const container = document.getElementById("events");
  container.innerHTML = events.map(event => `
    <div class="card">
      <strong>${event.name}</strong><br>
      Date: ${event.date} <br>
      Location: ${event.location}
    </div>
  `).join("");
}

function renderStudents(students) {
  const container = document.getElementById("students");
  container.innerHTML = students.map(student => `
    <div class="card">
      <strong>${student.name}</strong><br>
      ID: ${student.id} <br>
      Class: ${student.class} <br>
      Age: ${student.age}
    </div>
  `).join("");
}


// Example filter: show only students aged 18+
const adultStudents = data.students.filter(s => s.age >= 18);

// -------- Initialize Page --------
renderEvents(data.events);
renderStudents(adultStudents); // ← showing only 18+ students
