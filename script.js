const API_URL = "https://jsonplaceholder.typicode.com/users";
const userContainer = document.getElementById("userContainer");
const statusDiv = document.getElementById("status");
const reloadBtn = document.getElementById("reloadBtn");

// Fetch and display users
async function fetchUsers() {
  userContainer.innerHTML = "";
  statusDiv.textContent = "Loading users...";

  try {
    const response = await fetch(API_URL);

    // Handle HTTP errors
    if (!response.ok) {
      throw new Error(`HTTP Error: ${response.status}`);
    }

    const users = await response.json();

    displayUsers(users);
    statusDiv.textContent = "Data loaded successfully ✅";

  } catch (error) {
    console.error("Error fetching data:", error);
    statusDiv.textContent = "Failed to load data ❌ (Check internet connection)";
  }
}

// Display users
function displayUsers(users) {
  userContainer.innerHTML = "";

  users.forEach(user => {
    const card = document.createElement("div");
    card.classList.add("user-card");

    card.innerHTML = `
      <h3>${user.name}</h3>
      <p><strong>Email:</strong> ${user.email}</p>
      <p><strong>Address:</strong> 
        ${user.address.street}, ${user.address.city}
      </p>
    `;

    userContainer.appendChild(card);
  });
}

// Reload button event
reloadBtn.addEventListener("click", fetchUsers);

// Initial load
fetchUsers();