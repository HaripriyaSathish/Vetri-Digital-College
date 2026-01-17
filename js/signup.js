function createAccount() {
  const name = document.getElementById("signupName").value;
  const password = document.getElementById("signupPassword").value;
  const msg = document.getElementById("signup-msg");

  if (name === "" || password === "") {
    msg.style.color = "red";
    msg.textContent = "All fields are required";
    return;
  }

  // Store user details
  localStorage.setItem("userName", name);
  localStorage.setItem("userPassword", password);

  msg.style.color = "green";
  msg.textContent = "Account created successfully!";

  setTimeout(() => {
    window.location.href = "login.html";
  }, 1000);
}
