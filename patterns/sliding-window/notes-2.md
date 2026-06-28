
### 3 step to solve any sliding window pattern
1. Identify Pattern -> sliding window
    - is this array/string/list question ? yes or no
    - kya subArray or subString ki baat ki gayi hai ?
    - find combination like max,min,sum,greater than equal to ?
2. is fixed or variable window ? - Fixed or variable window
    - fixed window - k size sub array
    - variable window: dynamic size sub Array
3. findout data/info(window information) --> like sum/max/min in sub array
4. Slide the window/change the size 
    - 1st window: i = 0, j = k(4)
    - 2nd window:  i = j, j = j + k;
    - then findout data/info for new window(2nd window) --> like min/max/sum in sub array 
5. repeat above 4 steps until ---> window jab tak khatam na ho jaye or repeat until end of array or until we got answer.

- first think like humans during problem solving then logical thinking(think like a computer).
- think in different cases

- in variable size window, keep -> low = 0 and high = 0 as initial value.
- 