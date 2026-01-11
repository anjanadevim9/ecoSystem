const rewardList = document.getElementById('rewardList');
const form = document.getElementById('rewardForm');
const nameInput = document.getElementById('name');

const backendURL = 'http://localhost:8080/rewards'; // Update if needed

// Fetch rewards from backend
function loadRewards() {
    fetch(backendURL)
        .then(res => res.json())
        .then(data => {
            rewardList.innerHTML = '';
            data.forEach(r => {
                const li = document.createElement('li');
                li.textContent = r.name;

                // Delete button
                const delBtn = document.createElement('button');
                delBtn.textContent = 'Delete';
                delBtn.onclick = () => {
                    fetch(`${backendURL}/${r.id}`, { method: 'DELETE' })
                        .then(() => loadRewards());
                };

                li.appendChild(delBtn);
                rewardList.appendChild(li);
            });
        });
}

// Add new reward
form.addEventListener('submit', (e) => {
    e.preventDefault();
    fetch(backendURL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: nameInput.value })
    }).then(() => {
        nameInput.value = '';
        loadRewards();
    });
});

// Initial load
loadRewards();
