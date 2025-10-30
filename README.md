# contact_form

# Contact Form with Validation

A simple, client-side contact form built with HTML, CSS, and JavaScript. It includes input validation for name, email, and message fields, with user-friendly error and success messages. No server-side processing is required—it's purely front-end.

# Features

Form Fields: Name (text), Email (email), Message (textarea), and Submit button.
Client-Side Validation:
Checks for non-empty name and message.
Validates email format using regex (e.g., must include "@" and a domain).
Prevents form submission if any field is invalid.
User Feedback: Displays red error messages below invalid fields and a green success message on valid submission.
Responsive Design: Clean, centered layout with basic styling.
Edge Case Handling: Tested for empty inputs, invalid emails (e.g., "test" or "test@"), and special characters.

# Technologies Used

HTML: Structure of the form and page.
CSS: Styling for layout, colors, and responsiveness.
JavaScript: Form validation, event handling, and dynamic feedback.

# Setup Instructions

Download or Clone: Ensure you have the project files in a folder (e.g., contact-form-project).
File Structure: Your folder should contain:

Copy code
contact-form-project/
├── index.html      # Main HTML file
├── styles.css      # CSS styling
├── script.js       # JavaScript validation
└── README.md       # This file

Open in Browser: Double-click index.html or open it in a browser like Chrome. No additional setup (e.g., server) is needed.

# Usage

Fill out the form fields.
Click "Submit".
If inputs are invalid, error messages will appear below the fields.
If valid, a success message will show, and the form will reset.
Test with edge cases: Leave fields empty, enter invalid emails, or use special characters.
Testing
Empty Fields: Submit without filling anything—errors should appear for all fields.
Invalid Email: Try emails like "test", "test@", or "user@domain" (missing parts).
Valid Submission: Enter a name, valid email (e.g., "user@example.com"), and a message—success message should appear.
Browser Compatibility: Tested in Chrome; should work in other modern browsers.
Learning Outcomes
Form handling and event listeners in JavaScript.
Input validation using regex.
DOM manipulation for showing/hiding messages.
Basic CSS for styling and responsiveness.

# Author

Created as a demo project. Feel free to modify and use!

# License

This project is open-source and free to use for educational purposes.

