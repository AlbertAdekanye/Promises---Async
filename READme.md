# JavaScript Promises

This project contains examples and practice exercises for understanding JavaScript Promises and asynchronous programming.

## What is a Promise?

A Promise is a JavaScript object used to handle asynchronous operations.

A promise has 3 states:

* Pending → operation still running
* Fulfilled → operation completed successfully
* Rejected → operation failed

Example:

```javascript id="y7k1q2"
const promise = new Promise((resolve, reject) => {
  let success = true;

  if (success) {
    resolve("Operation successful");
  } else {
    reject("Operation failed");
  }
});
```

---

# Promise Methods Covered

## 1. `.then()`

`.then()` runs when a promise is successful.

Example:

```javascript id="a2m9v0"
Promise.resolve(5)
  .then((result) => {
    return result * 2;
  })
  .then((result) => {
    console.log(result);
  });
```

Output:

```bash id="p4z8x1"
10
```

Explanation:

* First promise resolves with `5`
* `5 * 2 = 10`
* Second `.then()` receives `10`

---

## 2. `.catch()`

`.catch()` handles errors from rejected promises.

Example:

```javascript id="w8n3d7"
Promise.reject("Something went wrong")
  .catch((error) => {
    console.log(error);
  });
```

Output:

```bash id="u6b1q0"
Something went wrong
```

---

## 3. `Promise.resolve()`

Creates a promise that immediately resolves.

Example:

```javascript id="l3p8k9"
Promise.resolve("Success")
  .then(console.log);
```

Output:

```bash id="r0m7t2"
Success
```

---

## 4. `Promise.reject()`

Creates a promise that immediately rejects.

Example:

```javascript id="h7s2n5"
Promise.reject("Error occurred")
  .catch(console.log);
```

Output:

```bash id="j1f9v4"
Error occurred
```

---

## 5. `Promise.all()`

Runs multiple promises together.

* Waits for ALL promises to finish
* Fails if one promise rejects

Example:

```javascript id="k4x8p1"
const p1 = Promise.resolve(10);
const p2 = Promise.resolve(20);
const p3 = Promise.resolve(30);

Promise.all([p1, p2, p3])
  .then((results) => {
    console.log(results);
  });
```

Output:

```bash id="m8v2s0"
[10, 20, 30]
```

Explanation:

* All promises finish
* Results are returned as an array

---

## 6. `Promise.race()`

Returns the first promise that finishes.

Example:

```javascript id="n1q7r5"
const fast = new Promise((resolve) => {
  setTimeout(() => resolve("Fast"), 1000);
});

const slow = new Promise((resolve) => {
  setTimeout(() => resolve("Slow"), 3000);
});

Promise.race([fast, slow])
  .then(console.log);
```

Output:

```bash id="d9w0y3"
Fast
```

Explanation:

* `fast` finishes first
* `Promise.race()` returns its result

---

## Loading Indicator Example

This project also demonstrates:

* loading spinners
* timeout handling
* UI updates with promises

Example concepts used:

```javascript id="q2p6z1"
Promise.race([
  getData(),
  timeout()
]);
```

This is useful for:

* API requests
* preventing long waits
* handling slow networks

---

# Concepts Practiced

* Asynchronous JavaScript
* Promise chaining
* Error handling
* Loading states
* Timeouts
* UI updates
* Async flow control

---

# Author
Albert 

Built while learning JavaScript Promises and asynchronous programming.
