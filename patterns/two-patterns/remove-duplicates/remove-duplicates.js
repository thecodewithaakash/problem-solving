// Question : https://leetcode.com/problems/remove-duplicates-from-sorted-array/

// 1. Brute Force Approach

// var removeDuplicates = function(nums) {
//     let arr = [];
//     for(let i = 0;i<nums.length;i++){
//         if(nums[i] !== nums[i + 1]){
//             arr.push(nums[i])
//         }
//     }
//     return arr;
// };

// console.log(removeDuplicates([1,1,2]))

// 2. little better solution

// var removeDuplicates = function(nums) {

// if (nums.length === 0) return 0;

//     let j = 0
//     for(let i = 1;i<nums.length;i++){
//         if(nums[i] !== nums[j]){
//             j = j + 1;
//             /*
//                 1. When `nums[i] !== nums[j]`, it means a **new unique element** is found.
//                 2. then we can assign `nums[j] = nums[i]`, so `nums[j]` takes the value of `nums[i]`.
//                 3. This updates `nums[j]` to the **latest unique element**.
//                 4. In the next iteration, `nums[j]` remains the **reference unique value**.
//                 5. Meanwhile, `nums[i]` continues iterating through the remaining array elements.
//                 6. This process keeps all unique values **stored sequentially at the beginning of the array**.

//                 **One-liner:**
//                 `nums[i]` scans the array, and whenever a new unique value is found, it is copied to `nums[j]`, keeping the array unique in-place.
//                 - nums[j] = nums[i] is needed to overwrite duplicate values and place the next unique element at the correct index.
//             */
//             nums[j] = nums[i];
//             // console.log(nums[j]);
//         }
//     }
//     return j + 1;
// };

// var removeDuplicates = function (nums) {
//   let i = 1; // cm
//   let ans = 1; 
//   let j = 0;  // officer

//   while (i < nums.length) {
//     if (nums[i] === nums[i - 1]) {
//       i++;
//       continue;
//     }
//     nums[j] = nums[i];
//     j++;
//     ans++;
//     i++;
//   }
//   return ans;
// };

// console.log(removeDuplicates([0, 0, 1, 1, 1, 2, 2, 3, 3, 4]));

// TC : O(n)
// SC: O(1)


var removeDuplicates = function (nums) {
  if (nums.length === 0) return 0;

  let i = 0;     // fast pointer (scanner)
  let j = 1;     // slow pointer (writer)
  let ans = 1;   // count of unique elements

  while (i < nums.length) {
    if (nums[i] !== nums[i - 1]) {
      nums[j] = nums[i];
      j++;
      ans++;
    }
    i++;
  }
  return ans;
};


console.log(removeDuplicates([0, 0, 1, 1, 1, 2, 2, 3, 3, 4]));