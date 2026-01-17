function loginUser() {
  const loginName = document.getElementById("loginName").value;
  const loginPassword = document.getElementById("loginPassword").value;
  const msg = document.getElementById("login-msg");

  const storedName = localStorage.getItem("userName");
  const storedPassword = localStorage.getItem("userPassword");

  if (loginName === storedName && loginPassword === storedPassword) {
    localStorage.setItem("loggedInUser", storedName);
    window.location.href = "index.html";
  } else {
    msg.style.color = "red";
    msg.textContent = "Invalid login details";
  }
}
