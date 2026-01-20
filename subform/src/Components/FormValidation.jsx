function validate(values) {
  let errors = {};

  // First Name
  if (!values.firstName.trim()) {
    errors.firstName = "First Name is required";
  }

  // Last Name
  if (!values.lastName.trim()) {
    errors.lastName = "Last Name is required";
  }

  // Email
  const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[A-Za-z]{2,}$/;
  if (!values.email.trim()) {
    errors.email = "Email is required";
  } else if (!emailPattern.test(values.email)) {
    errors.email = "Invalid email format";
  }

  // Mobile Number
  const mobilePattern = /^[0-9]{10}$/;
  if (!values.mobile.trim()) {
    errors.mobile = "Mobile Number is required";
  } else if (!mobilePattern.test(values.mobile)) {
    errors.mobile = "Enter valid 10 digit number";
  }

  // Gender
  if (!values.gender) {
    errors.gender = "Please select gender";
  }

  // DOB
  if (!values.dob) {
    errors.dob = "Please select date";
  }

  // City
  if (!values.city.trim()) {
    errors.city = "City is required";
  }

  // Pincode
  const pinPattern = /^[0-9]{6}$/;
  if (!values.pin.trim()) {
    errors.pin = "Pin Code is required";
  } else if (!pinPattern.test(values.pin)) {
    errors.pin = "Enter valid 6 digit pin";
  }

  // State
  if (!values.state.trim()) {
    errors.state = "State is required";
  }

  // Country
  if (!values.country.trim()) {
    errors.country = "Country is required";
  }

  // Course
  if (!values.course) {
    errors.course = "Please select a course";
  }

  return errors;
}

export default validate;
