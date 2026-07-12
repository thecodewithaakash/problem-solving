- arrays and linked lists are the fundamental (primitive) building blocks of almost all higher-level data structures.
  - Stack
  - Queue
  - deQueue
  - Tree
  - Graphs

- mostly two pointer applied/useful on Arrays/Linked List questions but in 99% cases two pointer not useful in:
  - Tree
  - Graph
  - Stack
  - Queue
  - DP

### mastering two pointer

- Yes — the two‑pointer technique generally works on sorted arrays, because sorting ensures predictable movement of pointers (left/right) to increase or decrease the sum.
- when to use two pointer:
  - if problems is Array/Linked list.
  - if array is sorted / Sort or we need to sort it(or what happen if we sort it that given unsorted array).
    - In array problem,if we need to return number(arr[i]) then try to sort the array but if need to return index(i) then i think not need/neccessary to sort array. ---> Read about it ?
    - if we return number(arr[i],arr[j]) -> then sort it the given array & use two pointer.
    - if we return index(i,j) & have already sorted array then use Two Pointer.
    - if we return index(i,j) but unsorted array then no need to use two pointer & also not need to sort the array because index gets mess up. - the two‑pointer technique generally works on sorted arrays

  - Merge / Remove duplicate / re arrange(re-arrangement of number or swap the number)
  - Detect cycle in Linked list(or i think during problem solving,if this problem solved by Detect cycle then i think/try to use two pointer.)
  - find/return pair/triplets/Quadrupples/x trupples(to multiply or be multiplied by four),then try/think to use Two pointer.
  - Do not use Extra space then we will try to use two pointer or In order/In-place -> No Extra space.

- is two pointer & sliding window same ? No.
- In two pointer,both pointers coordinate each other.

- in real world DSA, we are not only using two pointer/Binary search/BackTracking, it is based on problem/situation because the purpose of DSA is develop ability to solve/approach/think problems.it's based on probability like two pointer have 50% probability other like Binary search/Backtracking have 30% probability.

- if Question says "sorted array" → Think Two Pointers.
- if Question says "unsorted array + return indices" → Think Hash Map.

* **Sorted array + return values (or indices)** → **Two Pointers** (`O(n)`)
* **Unsorted array + return indices** → **Hash Map** (`O(n)`)

Example (unsorted):

```text
nums = [3,2,4], target = 6

Map:
3 -> 0
2 -> 1
Need 4 → found at index 2

Return: [1,2]
```

### Rule of thumb

- ✅ **Sorted** → Think **Two Pointers** first.
- ✅ **Unsorted + need indices** → Think **Hash Map** first.
- ✅ **Unsorted + need values only** → Hash Map is usually the best unless sorting is allowed (sorting changes the original indices).

## solving this question : https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/description/

1. Brute force approach

```js
// Brute force

function twoPointer(nums, target) {
  for (let i = 0; i < nums.length; i++) {
    if (nums[i] + nums[i + 1] === target) {
      return [i, i + 1];
    }
  }
  return [];
}

console.log(twoPointer([2, 7, 11, 15], 9));

// little more optimized brute force
var twoSum = function (numbers, target) {
  const n = numbers.length;

  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      if (numbers[i] + numbers[j] === target) {
        // Problem requires 1-based indexing
        return [i + 1, j + 1];
      }
    }
  }

  // As per problem statement, exactly one solution exists
  return [];
};

// Complexity Analysis
// Time Complexity: O(n²)
// Space Complexity: O(1)

// - the above algorithm uses lot's of memory like suppose if we have 10^6(8 MB) then it is use double of memory -> 10^12(8 TB) due to O(n^2) time complexity.
```

- (10¹²) equals 1000 Gigabytes (1 TB = 1000 GB).

* **10⁶ (1 million)** numbers
  → ~**8 MB** (if stored as 64-bit numbers)

* **10¹² (1 trillion)** numbers
  → ~**8 TB** (not 1000 GB)

---

**Rule of thumb:**

```
Memory ≈ count × 8 bytes
```

So:
10^6(1 million) ===> 1 million ===> 1MB

- 10⁶ × 8 bytes = **8,000,000 bytes ≈ 8 MB**
- 10¹² × 8 bytes = **8,000,000,000,000 bytes ≈ 8 TB**

| Unit | Bytes                   |
| ---- | ----------------------- |
| 1 KB | 1,024 bytes             |
| 1 MB | 1,048,576 bytes         |
| 1 GB | 1,073,741,824 bytes     |
| 1 TB | 1,099,511,627,776 bytes |

- Memory (bytes) = number_of_elements × bytes_per_element
- 10⁶ numbers × 8 bytes = 8 MB

| Common Saying | Technically               |
| ------------- | ------------------------- |
| 1 MB          | ~1,000,000 bytes (approx) |
| 1 MiB         | 1,048,576 bytes (exact)   |

1 million bytes ≈ 1 MB
1 billion bytes ≈ 1 GB
1 trillion bytes ≈ 1 TB

#### little better solution : from brute force to better solution using Hashmap

```js
function twoSum(numbers, target) {
  let map = new Map();
  for (let i = 0; i < numbers.length; i++) {
    const complement = target - numbers[i];

    if (map.has(complement)) {
      return [map.get(complement) + 1, i + 1];
    }
    map.set(numbers[i], i);
  }

  return [];
}

// - Hashmap TC: O(n) -> order of (n).
// - Hashmap SC: O(n).
// - Average lookup: O(1)

// hashmap took too much space because we are storing all elements + indexes of array.
// suppose if 10 elements in array then we are storing 20 elements in map (10 elements + 10 indexes).

/* suppose -. 10^5(1 lakh) elements in array then we are storing 2*10^5(2 lakh) elements in map & assume architecture has 8 bytes for each element then
        2*10^5 * 8 = 1.6 * 10^6 bytes = 1.6 MB space which is too much space
          - 2*10^5 = 2 lakh 
          - 2 lakh * 8 = 1600000 => 1.6 * 10^6 = 1.6MB because -> (1.6 million bytes because 1 million = 10 lakh so 16 lakh === 1.6 million bytes)
    

- suppose if 10^9 elements in array then we are storing 2*10^9 elements in map & assume architecture has 8 bytes for each element then
        2*10^9 * 8 = 16 * 10^9 bytes = 16 GB space for just storing map which is not feasible.
        
 /* In problem solving:
   - Using more time is acceptable if needed.
   - But consuming too much space (memory) should be the last option.
   - Optimize for space first, then balance with time. */
   
```

## Optimized solution with "Two Pointer".

- first we sort the array if array is not sorted & we need to return numbers(nums[i],nums[j])

```cpp

class Solution {
public:
    vector<int> twoSum(vector<int>& numbers, int target) {
       int j = numbers.size() - 1;
       int i = 0;
       while(i < j){
       int sum = numbers[i] + numbers[j];
        if(sum == target) return {i+1,j+1};
        else if(sum > target) j--;
        else i++;
       }
       return {};
    }
};

/*
### This above code worked these cases:
- if we need to return numbers(nums[i],nums[j]) & array is sorted.
- if we need to return index(i,j) & array is sorted.
*/

```

#### Pointer Movement Rule

int sum = nums[i] + nums[j]

- sum == target → answer found
- sum > target → decrease sum → j--
- sum < target → increase sum → i++

### Loop Condition

- Continue while i < j
- Ensures no duplicate or invalid pairs

- TC(after two pointer ->O( n logn))
- SC: O(1)

### How TC is O(n log n) of two pointer ?

Sorting the array
→ Comparison-based sorting takes O(n log n)

Applying two pointers after sorting
→ Single pass: O(n)

Total time : O(n log n) + O(n) ≈ O(n log n)

### Observations: https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/description/

- brute force TC: O(n2)
- better(using hashmap): O(n)
- Optimized: O(n logn)

### Homework ?

- sort the array on the basis of length ?
  - arr.length
  - i / arr.length
