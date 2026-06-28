// Brute force

// function twoSum(nums,target){
//     for(let i = 0;i<nums.length;i++){
//         if(nums[i] + nums[i + 1] === target){
//             return [i,i+1];
//         }
//     }
//     return [];
// }

// console.log(twoSum([2,7,11,15],9));

// little more optimized brute force

var twoSum = function (numbers, target) {
    const n = numbers.length;
    // console.log(n);
    

    for (let i = 0; i < n; i++) {
        for (let j = i + 1; j < n; j++) {
            if (numbers[i] + numbers[j] === target) {
                // Problem requires 1-based indexing
                return [i + 1, j + 1];
            }
        }
    }

    // As per problem statement, exactly one solution exists
    return []; // or {} or -1 based on preference
};

console.log(twoSum([2,7,11,15],15));

// Complexity Analysis

// Time Complexity: O(n²)
// Space Complexity: O(1)

// litte better solution

// function twoSum(numbers,target) {
//      let map = new Map();
//   for (let i = 0; i < numbers.length; i++) {
//     const complement = target - numbers[i];

//     if (map.has(complement)) {
//       return [map.get(complement) + 1, i + 1];
//     }
//     map.set(numbers[i], i);
//   }

//   return [];
// };

// Complexity
// Time: O(n)
// Space: O(n)

// hashmap took too much space because we are storing all elements + indexes of array.
// suppose if 10 elements in array then we are storing 20 elements in map (10 elements + 10 indexes).

/* suppose -. 10^5 elements in array then we are storing 2*10^5 elements in map & assume architecture has 8 bytes for each element then 
        2*10^5 * 8 = 1.6 * 10^6 bytes = 1.6 MB space which is too much space 
        
- suppose if 10^9 elements in array then we are storing 2*10^9 elements in map & assume architecture has 8 bytes for each element then 
        2*10^9 * 8 = 16 * 10^9 bytes = 16 GB space for just storing map which is not feasible. 
*/ 




// so we can optimize space by using two pointer approach because array is sorted.