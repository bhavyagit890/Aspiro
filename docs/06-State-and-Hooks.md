# useState

## What is State?

State is data owned by a component that can change over time.

Whenever state changes, React re-renders the component.

---

## Why not use a normal variable?

Changing a normal JavaScript variable does not trigger a React re-render.

`useState` notifies React that the state has changed.

---

## Syntax

```jsx
const [count, setCount] = useState(0);
```

- `count` → current state value
- `setCount` → function used to update the state
- `0` → initial value

---

## Props vs State

| Props | State |
|--------|--------|
| Passed by parent | Owned by component |
| Read-only | Can change |
| Used for communication | Used for dynamic data |

## State Batching

React batches multiple state updates together to improve performance by reducing unnecessary re-renders.

Example:

```jsx
setCount(count + 1);
setCount(count + 1);
```

Result:

```
1
```

Both updates use the same old state value.

---

## Functional Updates

When the next state depends on the previous state, use:

```jsx
setCount((prev) => prev + 1);
```

Example:

```jsx
setCount((prev) => prev + 1);
setCount((prev) => prev + 1);
```

Result:

```
2
```

Each update receives the latest state value.