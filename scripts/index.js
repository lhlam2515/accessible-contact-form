const contactForm = document.getElementById("contact-form");
const successModal = document.getElementById("success-modal");

const validations = {
  "first-name": (value) => value.trim().length > 0,
  "last-name": (value) => value.trim().length > 0,
  email: (value) => ({
    required: value.trim().length === 0,
    invalid: !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value),
  }),
  "query-type": (value) =>
    Boolean(value) && ["general-enquiry", "support-request"].includes(value),
  message: (value) => value.trim().length > 0,
  consent: (value) => value === true || value === "on",
};

const errorMessages = {
  "first-name": "This field is required.",
  "last-name": "This field is required.",
  email: {
    required: "This field is required.",
    invalid: "Please enter a valid email address.",
  },
  "query-type": "Please select a query type",
  message: "This field is required.",
  consent: "You must consent to continue",
};

const validateField = (field, value, validations, errorMessages) => {
  const validation = validations[field](value);
  const errorMessage = errorMessages[field];

  if (typeof validation === "boolean") {
    return validation ? null : errorMessage;
  } else if (typeof validation === "object") {
    for (const [key, isError] of Object.entries(validation)) {
      if (isError) {
        return errorMessage[key];
      }
    }
  }
  return null;
};

const showError = (field, message) => {
  const errorField = document.getElementById(`${field}-error`);
  const inputField = document.getElementById(field);

  errorField.textContent = message;
  inputField.setAttribute("aria-invalid", message ? "true" : "false");
};

const validateForm = (formData, validations, errorMessages) => {
  let isValid = true;

  const validatedFields = Array.from(Object.keys(validations));
  for (const field of validatedFields) {
    const value = formData.get(field);
    const error = validateField(field, value, validations, errorMessages);

    if (error) isValid = false;
    showError(field, error);
  }

  return isValid;
};

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(contactForm);
  const isValid = validateForm(formData, validations, errorMessages);

  if (isValid) {
    successModal.showModal();
    setTimeout(() => {
      successModal.close();
    }, 3000);
    contactForm.reset();
  }
});

successModal.addEventListener("click", (event) => {
  if (event.target === successModal || event.target.id === "close-modal") {
    successModal.close();
  }
});
