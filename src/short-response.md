# Short Response Questions

## Question 1: Promise States

What are the three states of a Promise? For each state, explain what it represents and which Promise method (`.then()` or `.catch()`) is used to handle it.

**Your Answer:**

1. Pending - this is the initial state. The promise is neither fulfilled nor rejected yet; the async operation would still be in progress. No handler runs while a promise is pending; you would need to wait in `.then()` and `.catch()`. 

2. Fulfilled - the async operation completed successfully, and the promise now has a resulting value. It is handled by `.then()`.

3. Rejected - the async operation failed, and the promise now has an error. It is handled by `.catch()`.

## Question 2: Callback Hell vs. Promise Chaining

Explain why deeply nested callbacks (callback hell) are problematic, and describe how Promise chaining with `.then()` solves this problem.

**Your Answer:**

Callback hell is problematic because the code will literally drift rightward with each nested level, making it harder to follow the steps and difficult to modify. Error handling is repetitive and easy to miss, with each callback requiring its own error-handling logic. A promise can fix this issue by allowing us to structure the code in a single line because `.then()` returns a new promise, making it easier to pass values forward.

## Question 3: Error Handling with `.catch()`

If you have a chain of three `.then()` calls followed by a single `.catch()`, and the second `.then()` throws an error, what happens? Why is this behavior useful?

**Your Answer:**

When the second `.then()` throws an error, the promise becomes rejected, and that rejection skips over the third `.then()` entirely because `.then()` only runs on fulfillment, not rejection. The rejection is transmitted down the chain until it hits the `.catch()`, which catches and handles it. This is useful because it lets us handle errors from any step in the chain with a single `.catch()` at the end of the code.