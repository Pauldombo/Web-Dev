function validateUsername(userName) {
  const usernamepattern = /^[a-zA-Z][a-zA-Z0-9_]{2,15}$/;
  return usernamepattern.test(userName)
    ? true
    : "Username must start with a letter and be 3-16 characters long, containing only letters, numbers and underscores";
}

function validateEmail(email) {
  const emailpattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  return emailpattern.test(email);
}

function validatePassword(password) {
  const passwordPattern =
    /^(?=.*[a-zA-Z])(?=.*\d)(?=.*[!@#$%^&*()_+.-])[a-zA-Z\d!@#$%^&*()_+.-]{8,20}$/;
  return passwordPattern.test(password)
    ? true
    : "Password must be 8-20 characters long and include at least one uppercase letter, one lowercase letter, one number, and one special character.";
}

function matchPassword(password, confirmPassword) {
  return password === confirmPassword ? true : "Password do not match";
}

document
  .getElementById("signup-form")
  .addEventListener("submit", function (event) {
    event.preventDefault();

    const userName = document.getElementById("Username").value;
    const email = document.getElementById("Email").value;
    const password = document.getElementById("Password").value;
    const confirmPassword = document.getElementById("checkPassword").value;

    const userNameValidate = validateUsername(userName);
    const emailValidate = validateEmail(email);
    const passwordValidate = validatePassword(password);
    const verifyPassword = matchPassword(password, confirmPassword);

    document.getElementById("Username-error").textContent =
      userNameValidate === true ? "" : userNameValidate;
    document.getElementById("Email-error").textContent = emailValidate
      ? ""
      : "invalid email format";
    document.getElementById("Password-error").textContent =
      passwordValidate === true ? "" : passwordValidate;

    document.getElementById("checkPassword-error").textContent =
      verifyPassword === true ? "" : verifyPassword;

    if (
      userNameValidate === true &&
      emailValidate === true &&
      passwordValidate === true &&
      verifyPassword === true
    ) {
      // Send data to backend API
      fetch("http://localhost:3000/api/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username: userName,
          email: email,
          password: password,
        }),
      })
        .then((response) => response.text())
        .then((data) => {
          alert(data);
        })
        .catch((error) => {
          console.error("Error:", error);
          alert("Signup failed");
        });
    }
  });
