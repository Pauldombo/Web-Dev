function validateEmail(email) {
  const input = document.createElement("input");
  input.type = "email";
  input.value = email;
  return input.checkValidity();
}
function validEmail(email) {
  const emailpa = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  return emailpa.test(email);
}

function validateUserName(userName) {
  const userNamp = /^[a-zA-Z][a-zA-Z0-9_]{2,15}$/;
  if (!userNamp.test(userName)) {
    return "User name contain invalid characters. User name must start with a letter and shouldn't be less than 3 or greater than 16";
  }
  return true;
}

function validatePassword(password) {
  const validpassword =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,16}$/;
  if (!validpassword.test(password)) {
    return "Password must be 8-16 characters long and include at least one uppercase letter, one lowercase letter, one number, and one special character.";
  }
  return true;
}

function matchPasswords(password, confirmPassword) {
  if (password === confirmPassword) {
    return true;
  } else {
    return "Incorrect Password";
  }
}

console.log(validatePassword("Pass@12?3"));
