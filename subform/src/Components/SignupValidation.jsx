function validation(values) {
  let error = {};

  const email_Pattern =
    /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

  const password_Pattern =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

    if (!values.name) {
    error.name = "Name shouldn't be empty";
    }
    else{
        error.name=""
    }
 

    // Email validation
  if (!values.email) {
    error.email = "Email shouldn't be empty";
  } else if (!email_Pattern.test(values.email)) {
    error.email = "Invalid email format";
  }

  // Password validation
  if (!values.password) {
    error.password = "Password shouldn't be empty";
  } else if (!password_Pattern.test(values.password)) {
    error.password = "Weak password (use A-Z, a-z, 0-9, special char)";
  }

  return error;
}

export default validation;
