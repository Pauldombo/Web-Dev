function validateUserName(userName) {
  const username = /^[a-zA-Z0-9][a-zA-Z0-9_]{8,15}$/;
  if (!username.test(userName)) {
    return "Username must start with a letter and be 3-16 characters long, containing only letters, numbers and underscores";
  }
  return true;
}

function validateEmail(email) {
  const emailpattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

  return emailpattern.test(email);
}

function validatePassword(password) {
  const passwordPattern =
    /^(?=.*[A-Za-z])(?=.*\d)(?=.*[!@#$%^&*()_+.-])[A-Za-z\d!@#$%^&*()_+.-]{8,20}$/;
  if (!passwordPattern.test(password)) {
    return "Password must be 8-20 characters long and include at least one uppercase letter, one lowercase letter, one number, and one special character.";
  }
  return true;
}

function matchPasswords(password, confirmPassword) {
  return password === confirmPassword ? true : "Password do not match";
}

console.log(validatePassword("Pass@12?3"));
