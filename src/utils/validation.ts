/**
 * Validates the contact form fields.
 * Returns an object indicating if the form is valid and any error messages.
 */
export function validateForm(data: { name: string; email: string; company: string; message: string }) {
  const errors: string[] = [];
  
  if (!data.name.trim()) {
    errors.push("Name is required.");
  }
  
  if (!data.company.trim()) {
    errors.push("Company is required.");
  }
  
  if (!data.message.trim()) {
    errors.push("Message is required.");
  }
  
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!data.email.trim()) {
    errors.push("Email is required.");
  } else if (!emailRegex.test(data.email)) {
    errors.push("Please enter a valid email address.");
  }
  
  return {
    valid: errors.length === 0,
    errors
  };
}
