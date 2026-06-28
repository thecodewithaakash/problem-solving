
/*
- “Debounce is technique which ensures a function runs only after a pause in rapid successive triggers within a given time window.”
- It’s like saying: “Wait until the user stops typing/clicking for a short delay, then run the function once.”  
👉 Example: In a search box, instead of firing on every keystroke, it waits until you stop typing for 300ms before making the API call.
- “Debounce resets the timer on each call, so the function executes only after
     no new calls occur within the wait period — perfect for search inputs, resize events, or button spam protection.”

- “Debounce delays execution until the activity stops, so the function runs once after no new triggers occur within the wait period.”
- this also helps in to reduce api calls.
*/

function Debounce(func, wait) {
  let timerId;
  return function (...args) {
    const context = this;          // capture current "this"
    clearTimeout(timerId);         // clear previous timer
    timerId = setTimeout(() => {
      func.apply(context, args);   // invoke with correct "this" + args
    }, wait);
  };
}
