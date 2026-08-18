let r = await fetch("http://127.0.0.1:8000/api/tasks", {
    method: "POST",
    headers: {
        "Content-Type": "application/json"
    },
    body: JSON.stringify({
        title: "Add learner progress",
        dueDate: "2026-09-12"
    })
});

let data = await r.json();

console.log(r.status);
console.log(data);

console.log("successfully created task with id:");


r = await fetch("http://127.0.0.1:8000/api/tasks", {
    method: "POST",
    headers: {
        "Content-Type": "application/json"
    },
    body: JSON.stringify({
        title: "Add learner progress"
    })
});

data = await r.json();

console.log(r.status);
console.log(data);

console.log("failed to create task with missing dueDate field, error message:");