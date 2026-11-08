# Block vs Inline Elements

## Block Elements

Block elements start on a new line and occupy the available horizontal space by default.

Examples:

- `<div>`
- `<nav>`
- `<h1>`
- `<p>`
- `<section>`
- `<header>`
- `<footer>`
- `<ul>`

## Inline Elements

Inline elements stay on the same line as surrounding content.

Examples:

- `<span>`
- `<a>`
- `<strong>`
- `<em>`

## Why did our Navbar appear vertically?

The Navbar contains block elements such as `<nav>`, `<h1>`, and `<ul>`. Since block elements start on a new line by default, the browser displays them one below another.

CSS can change this default behavior using layout techniques such as Flexbox.

# Flexbox

## Definition

Flexbox (Flexible Box Layout) is a CSS layout model used to arrange elements in rows or columns and control their alignment, spacing, and distribution.

## Why do we need Flexbox?

Flexbox simplifies layout creation by allowing developers to align and distribute elements efficiently.

## Important Terms

### Flex Container

The parent element on which `display: flex` is applied.

### Flex Items

The direct children of a Flex Container.

## Default Behaviour

When `display: flex` is applied, the children are arranged horizontally along the main axis.

###  Why do we apply display: flex to the parent instead of each child?
Flexbox controls how child elements are arranged inside their parent. Therefore, display: flex is applied to the parent (Flex Container), and it automatically controls the layout of all its direct children (Flex Items).

# justify-content

## Definition

`justify-content` is a Flexbox property used to align and distribute Flex Items along the **main axis** of a Flex Container.

## Common Values

- `flex-start`
- `center`
- `flex-end`
- `space-between`
- `space-around`
- `space-evenly`

## Why do we use `space-between` in Aspiro?

Our Navbar contains three major sections:

- Logo
- Navigation Links
- Call-to-Action Button

Using `justify-content: space-between` places these sections at opposite ends while distributing the available space between them, creating a clean and balanced navigation bar.

# Nested Flexbox

A Flex Container can contain another Flex Container.

Example:

<nav>  ← Flex Container

- `<h1>`
- `<ul>` ← Flex Container
  - `<li>`
  - `<li>`
  - `<li>`
- `<button>`

This is called Nested Flexbox.

It helps create complex layouts by organizing different sections independently.

### Why didn't you use justify-content: space-around instead of gap?
justify-content: space-around distributes all the available space in the container, causing the spacing to vary with the container's width. gap provides a fixed and consistent spacing between flex items, making it more suitable for navigation menus where links should remain grouped together.

# CSS Box Model

Every HTML element is represented as a rectangular box.

The Box Model consists of four parts:

1. Content
2. Padding
3. Border
4. Margin

## Content

The actual text, image, or element.

## Padding

Space inside the element between the content and the border.

## Border

Surrounds the padding and content.

## Margin

Space outside the element separating it from other elements.

---

# box-sizing

The `box-sizing` property determines how an element's width and height are calculated.

## content-box (default)

Padding and border are added outside the specified width.

## border-box

Padding and border are included inside the specified width.

Modern projects commonly use:

```css
*{
    box-sizing:border-box;
}
```

### Flex Container: 
The parent element on which display: flex is applied. Its direct children become flex items, and the container controls their layout, alignment, and distribution.

### Flex Item:
 A direct child of a flex container.