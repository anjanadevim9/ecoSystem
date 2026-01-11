const form = document.getElementById('userForm');
const tableBody = document.querySelector('#usersTable tbody');

const backendURL = 'http://localhost:8080/users'; // Update if needed

// Load all users
function loadUsers() {
    fetch(backendURL)
        .then(res => res.json())
        .then(users => {
            tableBody.innerHTML = '';
            users.forEach(user => {
                const row = document.createElement('tr');
                row.innerHTML = `
                    <td>${user.id}</td>
                    <td>${user.name}</td>
                    <td>${user.email}</td>
                    <td>${user.points}</td>
                    <td><button class="deleteBtn" onclick="deleteUser(${user.id})">Delete</button></td>
                `;
                tableBody.appendChild(row);
            });
        });
}

// Add new user
form.addEventListener('submit', e => {
    e.preventDefault();
    const data = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        points: parseInt(document.getElementById('points').value)
    };

    fetch(backendURL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    }).then(() => {
        form.reset();
        loadUsers();
    });
});

// Delete user
function deleteUser(id) {
    fetch(`${backendURL}/${id}`, { method: 'DELETE' })
        .then(() => loadUsers());
}

// Initial load
loadUsers();
