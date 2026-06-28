const inputElement = document.querySelector('input');

// const debounce = (func,wait) => {
//     return (e) => {
//         console.log(e);
//         func(e)
//     }
// }

// const debounce = (func,wait) => {
//     let timerId;
//     return (e) => {
//         console.log("calling");
//         clearTimeout(timerId) // this will clear previous timerId

//         // we delayed setTimeout but not actual function call -> return (e) => {
//         timerId = setTimeout(() => func(e),wait) // generate new timerID
//     }
// }


const debounce = (func,wait) => {
    let timerId; // undefined
    return (...args) => {  // using ...rest params for handling multiple parameters
        clearTimeout(timerId) // if timerID = undefined --> clearTimeout(undefined) → does nothing but if timerID !== undefined then --> it clear previously timerID.
        timerId = setTimeout(() => func(...args),wait) // here new timerID will be generated - New timer scheduled due "input event fires"
    }
}


const callApi = (e) => {
    console.log("calling API :",e.target.value);
}

// inputElement.addEventListener('input',callApi)

const debouncedCallApi = debounce(callApi,400);
// console.log(debouncedCallApi);

// Since the input event fires on every keystroke, clearTimeout() cancels the previous timer before scheduling a new one.
inputElement.addEventListener('input',debouncedCallApi)

// 'Aakash Saha ~ FinTech Software Engineer'.length // check in browser console



/* 

- Since the input event fires on every keystroke, clearTimeout() cancels the previous timer before scheduling a new one.
- search api simulation:
Type "a"
↓
input event
↓
debouncedCallApi()
↓
Timer #1 created

Type "ab" (before 400ms)
↓
input event
↓
debouncedCallApi()
↓
clear Timer #1
↓
Timer #2 created

Type "abc" (before 400ms)
↓
input event
↓
debouncedCallApi()
↓
clear Timer #2
↓
Timer #3 created

Stop typing
↓
No more input events
↓
Timer #3 survives for 400ms
↓
callApi() executes

*/