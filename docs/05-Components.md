# Chapter 5 - Components


---

# What is a Component?

## Definition

A React component is an independent, reusable piece of the User Interface that encapsulates its own structure, logic, and behavior.

Components are the building blocks of every React application.

---

# Characteristics

- Independent
- Reusable
- Modular
- Encapsulated
- Easy to Maintain

---

# Why do we need Components?

Without components,

large applications become difficult to read, maintain, and debug.

Components divide the application into smaller reusable pieces.

---

# Component-Based Architecture

React applications are built by combining multiple small components.

Example

App

↓

Home

↓

Navbar

↓

Hero

↓

Features

↓

Footer

---

# Component Composition

Component Composition is the process of combining multiple small components to build a larger interface.

---

# Functional Components

Modern React uses Functional Components.

Example

```jsx
function Navbar() {
    return <h1>Navbar</h1>;
}
```

---

# Class Components

Older versions of React used Class Components.

Modern applications primarily use Functional Components.

---

# Naming Convention

React Component names always begin with a Capital Letter.

Correct

Navbar

Incorrect

navbar (this represents a html element)

---

# Why are Components useful in Aspiro?

Aspiro contains many reusable UI elements.

Examples

- Navbar
- Footer
- Button
- Cards
- Dashboard Widgets

Instead of rewriting them on every page, we create reusable components.

## Component vs Function

A React component is a JavaScript function that returns JSX.

Every React component is a function, but not every JavaScript function is a React component.

Example of a normal function:

```javascript
function add(a, b) {
    return a + b;
}

## Modularity

Modularity is the process of dividing an application into independent modules, where each module has a specific responsibility.

Benefits

- Better readability
- Easier debugging
- Easier testing
- Reusability
- Scalability

## Import and Export

### export

Used to make a component, function, variable, or object available for use in other files.

### import

Used to bring exported code from another file into the current file.

Example

Navbar.jsx

export default Navbar;

App.jsx

import Navbar from "./components/Navbar";



## Why do React Components use `return`?

A React component is a JavaScript function.

Like every function, it returns a value.

In React, the returned value is usually JSX.

React reads the returned JSX and renders it on the screen.

Example:

```jsx
function Navbar() {
    return <h1>Aspiro</h1>;
}
```

If `return` is replaced with `console.log()`, the JSX is only printed to the browser console. Since nothing is returned, React has no UI to render.

---

## Why do we use parentheses with `return`?

Parentheses are used when returning multiline JSX.

Benefits:
- Improves readability.
- Makes formatting easier.
- Reduces the chance of syntax errors.
- Makes complex JSX easier to understand.

Although parentheses are optional for single-line JSX, they are considered a best practice for multiline JSX.


## Navbar

A Navbar (Navigation Bar) is a reusable UI component that provides users with navigation links to different sections or pages of an application.

It improves usability by helping users move through the application efficiently.

A Navbar is usually placed at the top of the page.


# Semantic HTML in Components

Semantic HTML uses meaningful tags that describe the purpose of the content.

Examples:

- `<nav>` → Navigation
- `<header>` → Header
- `<main>` → Main Content
- `<section>` → Page Section
- `<article>` → Independent Content
- `<footer>` → Footer

Benefits:

- Better Accessibility
- Better SEO
- Easier Code Readability
- Better Maintainability

# Props

## Definition

Props (Properties) are inputs passed from a parent component to a child component.

Props make components reusable and dynamic.

---

## Why do we need Props?

Without props, every component would contain hardcoded data.

Props allow the same component to display different data.

---

## Example

Parent

```jsx
<Navbar logo="Aspiro" />
```

Child

```jsx
function Navbar(props){
    return <h1>{props.logo}</h1>;
}
```

---

## Important

Props are passed as an object.

Example

```javascript
{
    logo: "Aspiro"
}
```

---

## JSX Expression

Anything inside `{}` is treated as a JavaScript expression.

Example

```jsx
<h1>{5 + 5}</h1>
```

Output

```
10
```

# Rendering Lists with map()

## Why do we use map()?

`map()` is a JavaScript array method that creates a new array by transforming each element of an existing array.

React uses `map()` to transform data into JSX elements.

Example:

```javascript
const links = ["Home", "Features", "Roadmap"];
```

↓

```jsx
[
    <li>Home</li>,
    <li>Features</li>,
    <li>Roadmap</li>
]
```

## Benefits

- Avoids hardcoding
- Makes UI dynamic
- Easy to add or remove items
- Improves code reusability

# Rendering Lists with `map()`

## Why does React use `map()`?

React uses JavaScript's `map()` method to transform an array of data into an array of JSX elements.

Example:

```javascript
const links = ["Home", "Features", "Roadmap"];
```

↓

```jsx
[
    <li>Home</li>,
    <li>Features</li>,
    <li>Roadmap</li>
]
```

### Benefits

- Avoids hardcoding UI
- Makes components dynamic
- Easy to add or remove items
- Keeps data separate from presentation

# React Keys

## What is a Key?

A key is a unique identifier assigned to elements rendered in a list.

## Why are Keys Needed?

Keys help React identify which list items have been added, removed, or updated during re-rendering.

Without keys, React compares elements by position, which can lead to unnecessary DOM updates.

## Best Practice

Use a unique and stable identifier such as an `id`.

Example:

```jsx
<li key={link.id}>{link.name}</li>
```

Avoid using array indexes as keys when the list can change dynamically.