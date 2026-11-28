const form = document.getElementById("registerForm");
const formMessage = document.getElementById("formMessage");
const savedSection = document.getElementById("savedSection");
const registrationList = document.getElementById("registrationList");
const clearBtn = document.getElementById("clearRegistrations");

const STORAGE_KEY = "lakshyaRegistrations";

function getRegistrations() {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
}

function renderRegistrations() {
  const registrations = getRegistrations();
  registrationList.innerHTML = "";

  if (registrations.length === 0) {
    savedSection.classList.add("hidden");
    return;
  }

  savedSection.classList.remove("hidden");

  registrations.forEach((item) => {
    const li = document.createElement("li");
    li.className = "registration-item";
    li.textContent = `${item.fullName} — ${item.selectedEvent} (${item.college})`;
    registrationList.appendChild(li);
  });
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const fullName = document.getElementById("fullName").value.trim();
  const email = document.getElementById("email").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const college = document.getElementById("college").value.trim();
  const selectedEvent = document.getElementById("eventSelect").value;

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const phonePattern = /^\d{10}$/;

  if (!fullName || !email || !phone || !college || !selectedEvent) {
    showMessage("Please fill in all fields before submitting.", "error");
    return;
  }

  if (!emailPattern.test(email)) {
    showMessage("Please enter a valid email address.", "error");
    return;
  }

  if (!phonePattern.test(phone)) {
    showMessage("Please enter a valid 10-digit phone number (numbers only).", "error");
    return;
  }

  // Save valid registration to localStorage
  const registrations = getRegistrations();
  registrations.push({ fullName, email, phone, college, selectedEvent });
  localStorage.setItem(STORAGE_KEY, JSON.stringify(registrations));
  renderRegistrations();

  showMessage(
    `Success! ${fullName} has been registered for ${selectedEvent}.`,
    "success"
  );
  form.reset();
});

clearBtn.addEventListener("click", () => {
  localStorage.removeItem(STORAGE_KEY);
  renderRegistrations();
});

function showMessage(text, type) {
  formMessage.textContent = text;
  formMessage.className = `form-message ${type}`;
}

// Display any previously saved registrations on page load
renderRegistrations();