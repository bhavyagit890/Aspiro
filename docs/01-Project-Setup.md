# Chapter 1: Project Setup

---

# Overview

Before developing Aspiro, we need to set up the project correctly. A proper project setup ensures maintainability, scalability, and a smooth development experience.

The frontend of Aspiro is built using React and Vite.

---

# What is React?

## Definition

React is an open-source JavaScript library developed by Meta (Facebook) for building user interfaces using reusable components.

React follows a component-based architecture where the UI is divided into small, reusable pieces called components.

---

## Why do we need React?

Without React, developers have to manually manipulate the DOM whenever the UI changes.

As applications grow larger, managing HTML, CSS, and JavaScript separately becomes difficult.

React simplifies this by allowing developers to build reusable UI components and efficiently update the page whenever data changes.

---

## Features

- Component-based architecture
- Virtual DOM
- Reusable UI
- Declarative programming
- One-way data flow
- Large ecosystem

---

## Why React for Aspiro?

Aspiro contains many pages:

- Landing Page
- Login
- Dashboard
- Career Roadmap
- Resume Analyzer
- Internship Finder

Many UI elements such as buttons, cards, navigation bars, and progress bars are reused across multiple pages.

React makes it easy to build these reusable components.

---

# What is Vite?

## Definition

Vite is a frontend build tool and development server used to create modern web applications quickly.

It provides a fast development environment and optimized production builds.

---

## Why do we need Vite?

Browsers cannot directly understand JSX.

React code must first be transformed into JavaScript that browsers understand.

Vite performs this transformation and also starts a local development server.

---

## Responsibilities of Vite

- Starts development server
- Converts JSX into JavaScript
- Hot Module Replacement (HMR)
- Optimized production build
- Fast module loading

---

## Why Vite for Aspiro?

Aspiro will eventually contain many components and pages.

Vite provides a fast development experience, making development smoother.

---

# React vs Vite

React is a JavaScript library used to build user interfaces.

Vite is a build tool used to run and build React applications.

React builds the UI.

Vite runs the project.

---

# What is npm?

npm (Node Package Manager) is the default package manager for Node.js.

It is used to install external libraries and dependencies.

Example:

npm install react-router-dom

---

# Project Folder Structure

Aspiro/

frontend/
docs/

The frontend folder contains the application code.

The docs folder contains documentation, architecture, interview preparation, and learning notes.

---

# Interview Questions

## Q1. What is React?

## Q2. What is Vite?

## Q3. Difference between React and Vite?

## Q4. What is npm?

## Q5. Why did you choose React?

## Q6. Why did you choose Vite instead of Create React App?

---

# Summary

React builds the UI.

Vite runs the React project.

npm manages packages.

A proper folder structure improves scalability and maintainability.