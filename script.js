document.getElementById("volunteerForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if (name && email && message) {
    document.getElementById("form-message").textContent = "Thank you for volunteering!";
    this.reset();
  } else {
    document.getElementById("form-message").textContent = "Please fill all the fields.";
  }
});
