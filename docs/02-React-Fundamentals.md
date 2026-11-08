# Chapter 2 - React Fundamentals

---


# 1. What is React?

## Definition

React is an open-source JavaScript library developed by Meta (Facebook) for building interactive and reusable user interfaces (UI).

React follows a component-based architecture, where the UI is divided into small, reusable components.

---

## Why was React created?

As web applications became larger, managing the UI using only HTML, CSS, and JavaScript became difficult.

Developers had to manually update the DOM whenever data changed, making applications harder to maintain.

React was created to simplify UI development by introducing reusable components and efficient UI updates.

---

## Features of React

- Component-Based Architecture
- Virtual DOM
- JSX
- Reusable Components
- Declarative Programming
- One-Way Data Flow
- Large Ecosystem

---

# 2. What is a Library?

## Definition

A library is a collection of pre-written code that developers can use to solve specific problems without writing everything from scratch.

Developers decide when and where to use the library.

---

## Example

Instead of creating UI elements manually using JavaScript,

```javascript
const button = document.createElement("button");
button.innerText = "Login";
```

React allows us to write

```jsx
<button>Login</button>
```

making UI development easier and more readable.

---

# 3. Library vs Framework

        | Library           | Framework |
|----------                       |-----------|
| Collection of reusable code | Complete structure for building applications |
| Developer controls the application flow | Framework controls the application flow |
| More flexible | More opinionated |
| You call the library | Framework calls your code |
| Example: React | Example: Angular |

---

## Why is React called a Library?

React only focuses on building the User Interface.

It does not force developers to use a specific router, styling library, or state management solution.

Developers are free to choose additional tools based on project requirements.

---

# 4. What is UI (User Interface)?

## Definition

The User Interface (UI) is the visual part of an application through which users interact with the software.

It is responsible for displaying information and accepting user input.

---

## Examples of UI

- Buttons
- Forms
- Navigation Bars
- Cards
- Dashboards
- Images
- Tables
- Input Fields

---

## What is NOT UI?

- Database
- Backend
- APIs
- Authentication Logic
- Server

---

# 5. React's Role in a Web Application

A modern web application consists of multiple layers.

```text
User

↓

React (UI)

↓

API

↓

Backend

↓

Database
```

React is responsible only for building and updating the User Interface.

It communicates with the backend through APIs.

---

# 6. What is JSX?

## Definition

JSX (JavaScript XML) is a syntax extension for JavaScript that allows developers to write HTML-like code inside JavaScript.

JSX makes writing React components simpler and more readable.

---

## Why do we need JSX?

Without JSX,

creating UI using JavaScript becomes lengthy and difficult.

Example:

```javascript
const heading = document.createElement("h1");
heading.innerText = "Welcome";
document.body.appendChild(heading);
```

With JSX,

```jsx
<h1>Welcome</h1>
```

the code is shorter and easier to understand.

---

# 7. Is JSX HTML?

No.

JSX looks similar to HTML but is not HTML.

For example,

HTML

```html
<div class="hero"></div>
```

JSX

```jsx
<div className="hero"></div>
```

Similarly,

HTML uses

```html
for
```

whereas JSX uses

```jsx
htmlFor
```

because `for` is a reserved keyword in JavaScript.

---

# 8. JSX Rendering Flow

The browser understands only

- HTML
- CSS
- JavaScript

It cannot understand JSX directly.

The rendering process is:

```text
Developer

↓

Writes JSX

↓

Vite

↓

Transforms JSX into JavaScript

↓

React

↓

DOM

↓

Browser
```

The browser never receives JSX directly.

---

# 9. Why are we using React in Aspiro?

Aspiro contains many pages and reusable UI elements such as:

- Navbar
- Buttons
- Cards
- Progress Bars
- Dashboard Widgets

React's component-based architecture allows us to build these components once and reuse them across multiple pages.

This improves maintainability, scalability, and code readability.

---

# Interview Questions

### Q1. What is React?

### Q2. Why is React a library?

### Q3. Difference between a library and a framework?

### Q4. What is a User Interface?

### Q5. What is JSX?

### Q6. Why do we use JSX?

### Q7. Is JSX HTML?

### Q8. Can browsers understand JSX directly?

### Q9. Explain the JSX rendering process.

### Q10. Why did you choose React for Aspiro?

---

# Common Misconceptions

❌ React is a programming language.

✅ React is a JavaScript library.

---

❌ JSX is HTML.

✅ JSX is JavaScript syntax that looks similar to HTML.

---

❌ React controls the backend.

✅ React is responsible only for the User Interface.

---

❌ Browsers understand JSX.

✅ Browsers only understand HTML, CSS, and JavaScript.

---

# Key Takeaways

- React is a JavaScript library for building User Interfaces.
- A library provides reusable functionality, while a framework provides a complete application structure.
- React focuses only on the UI layer.
- JSX makes writing UI easier and more readable.
- JSX is transformed into JavaScript before reaching the browser.
- React uses reusable components to build scalable applications.

---

# DOM

The Document Object Model (DOM) is a tree-like representation of an HTML document created by the browser. Every HTML element becomes a node that JavaScript can access and modify.

---

# Virtual DOM

The Virtual DOM is a lightweight JavaScript representation of the Real DOM.

It allows React to compare UI changes before updating the browser.

---

# Diffing

Diffing is React's process of comparing the previous Virtual DOM with the new Virtual DOM to determine what has changed.

---

# Reconciliation

Reconciliation is React's process of updating the Real DOM with only the necessary changes identified during Diffing.

---

# Why React is Fast

React minimizes expensive DOM operations by first updating the Virtual DOM and then applying only the required changes to the Real DOM.

### complete react flow
User clicks a button
        │
        ▼
State changes
        │
        ▼
React creates a New Virtual DOM
        │
        ▼
Diffing compares Old and New Virtual DOM
        │
        ▼
Reconciliation determines required updates
        │
        ▼
Only changed parts of the Real DOM are updated
        │
        ▼
Browser displays the updated UI