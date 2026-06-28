// - https://leetcode.com/problems/squares-of-a-sorted-array/description/

// Brute force
// TC : Time Complexity: O(n² log n) (sorting on every iteration) or O(n log n) or O(n2)
// var sortedSquares = function (nums) {
//   let sortedSquares = [];
//   for (let i = 0; i < nums.length; i++) {
//     sortedSquares = [...sortedSquares, nums[i] * nums[i]];
//     sortedSquares.sort((a,b) => a -b)
//   }
//   return sortedSquares;
// };

// console.log(sortedSquares([-4, -1, 0, 3, 10]));

// Better approach -> O(n)
// var sortedSquares = function(nums){
//    let sortedSquares = [];
//    sortedSquares = nums.map((num) => num * num).sort((a,b) => a - b);
//   return sortedSquares;
// }

// console.log(sortedSquares([-4, -1, 0, 3, 10]));

// Optimized Solution

// var sortedSquares = function (nums) {
//   nums = nums.map((num) => num * num)
//   let nums1 = nums.slice(0, nums.length / 2).sort((a,b) => a - b)
//   let nums2 = nums.slice(nums1.length).sort((a,b) => a - b)
//   console.log(nums1,nums2);

//   let i = 0;
//   let j = 0;
//   let sortedSquares = []; // remove let then try it...with functionName -> read about it

//   while (i < nums1.length && j < nums2.length) {
//     if (nums1[i]  < nums2[j] ) {
//       sortedSquares.push(nums1[i]);
//       i++;
//     } else {
//       sortedSquares.push(nums2[j]);
//       j++;
//     }
//   }

//   while (i < nums1.length) {
//     sortedSquares.push(nums1[i]);
//     i++;
//   }

//   while (j < nums2.length) {
//     sortedSquares.push(nums2[j]);
//     j++;
//   }

//   return sortedSquares;
// };

const sortedSquares = (nums) => {
  // handle this three case : nagative,postive,both negative/positive
  let positive = [];
  let negative = [];
  let sortedSquares = [];

  for (let i = 0; i < nums.length; i++) {
    if (nums[i] >= 0) {
      positive.push(nums[i]);
    } else {
      negative.push(nums[i]);
    }
  }

  if (negative.length === 0) {
    // it means "no negative element"
    for (let i = 0; i < positive.length; i++) {
      sortedSquares.push(positive[i] * positive[i]);
    }
    return positive;
  }

  if (positive.length === 0) {
    // it means "no positive element"
    for (let i = 0; i < negative.length; i++) {
      sortedSquares.push(negative[i] * negative[i]);
    }
    sortedSquares.reverse();
    return negative;
  }

  let i = 0,
    j = 0;
  let id = 0;
  let n = negative.length;
  let m = positive.length;
  const res = new Array(n + m).fill(0);

  for (let i = 0; i < n; i++) {
    negative[i] = negative[i] * negative[i];
    negative.reverse();
  }

  for (let i = 0; i < m.length; i++) {
    positive[i] = positive[i] * positive[i];
  }

  while ((i < n) & (j < m)) {
    if (negative[i] <= positive[j]) {
      res[id] = negative[i];
      id++;
      i++;
    } else {
      res[id] = positive[j];
      id++;
      j++;
    }
  }

  while (i < n) {
    res[id] = negative[i];
    id++;
    i++;
  }
  while (j < m) {
    res[id] = positive[j];
    id++;
    j++;
  }

  return res;
};

console.log(sortedSquares(-4, -1, 0, 3, 10));

// https://leetcode.com/problems/merge-sorted-array/

// function mergedArray(nums1, nums2) {

//   let m = 0; // for nums1
//   let n = 0; // for nums2
//   let mergedArray = [];

//   while (m < nums1.length && n < nums2.length) {
//     if (nums1[m] <= nums2[n]) {
//       mergedArray.push(nums1[m]);
//       m++;
//     } else {
//       mergedArray.push(nums2[n]);
//       n++;
//     }
//   }

//   while (m < nums1.length) {
//     mergedArray.push(nums1[m]);
//     m++;
//   }

//   while (n < nums2.length) {
//     mergedArray.push(nums2[n]);
//     n++;
//   }

//   return mergedArray;
// }

// console.log(mergedArray([1,2,3,0,0,0], [2,5,6]));
