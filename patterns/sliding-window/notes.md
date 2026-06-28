- sliding window means window will be expand or shrink ho sakta hai.
- two pointers used in sliding window to shrink/Expand the window.
    - ex: low(start or i) and high(end or j);
    - high++ ---> expand the window
    - low++ ---> shrink the window

- shrink ---> decrease the window
- expand ---> increase the window

### where sliding window mostly used ?
- is this --> Array/List/String question ? 
- linked list pr nhi lagega mostly(in 99.99% case pr nhi lagega).
- sub array means continous / sub string means continuous --> apply sliding window
- Sub Sequence means non-continuous --> sliding window nhi lagega.
- Are we finding: use Sliding window
    - Maximum
    - minimum
    - longest
    - shortest
    - Sum / Count / Average
    - atmost k / atleast k / exactly k 

- sliding window types:
    - Fixed
    - dynamic

- when length/size is given --> sub Array or sub string then it is  --> fixed window - k = 2
- when length/size is not given --> then use --> low and high pointer: dynamic window -> k is dynamic