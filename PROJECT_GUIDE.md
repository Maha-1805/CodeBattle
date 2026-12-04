# CodeBattle — Project Presentation Guide

## 1. Project overview

CodeBattle is a responsive, single-page coding contest registration interface. A contestant enters a full name, chooses a programming language, and selects an experience level. The page checks the form in the browser, gives feedback, and displays a confirmation summary.

**Important:** this is a front-end demonstration. The confirmation is not sent to a server and the information is not saved in a database.

## 2. Technologies used

- **HTML5** — page structure, form controls, labels, and confirmation content.
- **CSS3** — dark visual theme, responsive layout, glass-style card, focus states, and animations.
- **Vanilla JavaScript** — character counter, validation, loading state, and form interactions.
- **Browser APIs** — DOM selection and events, `setTimeout`, and built-in form reset/focus behavior.

The project has no framework, external library, or backend dependency. Open `index.html` in a modern browser to demonstrate it.

## 3. Project files

| File | Responsibility |
|---|---|
| `index.html` | Defines the header, introduction, registration form, error-message areas, and success panel. It links the stylesheet and JavaScript. |
| `style.css` | Defines colors and layout, input and button states, animations, responsive breakpoints, and reduced-motion behavior. |
| `script.js` | Validates the fields, updates the character count, prevents duplicate submission, and switches between the form and confirmation. |

## 4. How the page is organized

The page has three main areas:

1. **Header:** CodeBattle branding and registration status.
2. **Main content:** a contest introduction beside the registration card on larger screens. On smaller screens they stack vertically.
3. **Footer:** short contest branding.

The form contains the original three required fields:

- Full name
- Programming language: C, C++, Python, or Java
- Experience level: Beginner, Intermediate, or Advanced

After a valid submission, the form is replaced by a success panel showing the submitted values. “Register another contestant” resets the form and returns to the entry screen.

## 5. Design and responsive behavior

The visual theme uses a dark navy background with a purple accent and a restrained green success color. A centered registration card, clear labels, and consistent spacing keep the interface simple and easy to follow.

The centered card stays readable on desktop and fits smaller screens. A media query at **480px** adjusts the header, card padding, and page spacing for phones.

Animations are intentionally subtle: the card and feedback fade in, inputs show a focus outline, buttons respond to hover, and the loading indicator spins. The `prefers-reduced-motion` media query minimizes animation for people who have requested reduced motion in their device settings.

## 6. Form validation and submission flow

1. The page listens for typing, leaving a field, selecting an option, and submitting the form.
2. The name is trimmed to ignore leading and trailing spaces and normalized to a consistent Unicode form.
3. A name is rejected if it is empty, shorter than three characters, or contains characters other than letters and spaces. The letter check supports Unicode letters.
4. The language and experience selections are rejected if their values are empty.
5. Each field has its own error message. Once a field has been checked, its message updates as the user corrects it. The field’s `aria-invalid` value is also updated.
6. If any field is invalid, submission stops. If every field is valid, JavaScript saves a temporary in-memory snapshot of the entered values, disables the controls, and shows a loading spinner.
7. After a short delay, the page displays the submitted values in the success panel. This delay only demonstrates a loading state; it does not represent a network request.
8. The clear and register-again buttons reset the fields, messages, character counter, and screen state.

The `isSubmitting` flag and disabled controls prevent another submission while the loading state is active.

## 7. Accessibility details

- Each input has a matching visible `<label>`.
- Error and success text use live regions so assistive technologies can announce updates.
- `aria-invalid` communicates whether a field currently has an error.
- Decorative graphics are hidden from assistive technology with `aria-hidden`.
- The layout responds to narrow screens, and animations respect the reduced-motion preference.

## 8. Suggested live demonstration

1. Open `index.html` in a browser and introduce the three registration fields.
2. Submit the empty form to show the separate error messages.
3. Enter an invalid name such as `A1`; point out the minimum-length and allowed-character checks.
4. Correct it to a name such as `Alex Morgan`, choose Python and Intermediate, and show the character counter.
5. Submit the valid form to demonstrate the loading indicator and success summary.
6. Choose “Register another contestant” to demonstrate the reset flow.

## 9. Short presentation script

> “CodeBattle is a responsive coding contest registration page built with HTML, CSS, and vanilla JavaScript. HTML defines the form and its accessible labels, CSS creates the dark responsive design and animations, and JavaScript handles field validation and the page interactions. The form requires a valid name, programming language, and experience level. When the form is valid, it briefly shows a loading state and then displays a confirmation with the entered details. This is a front-end demo only; it does not store or send registration data.”

## 10. Common questions

**Does this save registrations?**  
No. The values are held temporarily in the browser to display the confirmation. There is no backend or database.

**Why use `preventDefault()`?**  
It stops the browser’s normal form navigation so JavaScript can validate the fields and show the result on the same page.

**Why separate HTML, CSS, and JavaScript?**  
It keeps page structure, appearance, and behavior in separate files, making the project easier to read and maintain.

**How could this become a real registration service?**  
It would need a backend API to receive and validate submissions, secure storage, and clear privacy and data-retention practices. Client-side checks alone are not sufficient for a real service.
