function maxSubarraySum(arr, k) {
  //   // brute force approach
  let i = 0;
  let j = k;
  let arrSum = [];
  let currentSum = 0;
  while (j <= arr.length) {
    for (let n = i; n < j; n++) {
      currentSum += arr[n];
    }
    arrSum.push(currentSum);
    currentSum = 0;
    i++;
    j++;
  }
  return Math.max(...arrSum);
}

// console.log(maxSubarraySum([1, 4, 2, 10, 23, 3, 1, 0, 20], 4));
// console.log(maxSubarraySum([100, 200, 300, 400], 2));
// console.log(maxSubarraySum([100, 200, 300, 400], 2));

function maxSubArraySum_(arr, k) {
  let i = 0;
  let j = k;
  let arrSum = [];
  let currentSum = 0;
  while (j <= arr.length) {
    // for (let n = i; n < j; n++) {
    //   currentSum += arr[n];
    // }
    // arrSum.push(currentSum)
    // currentSum = 0;
    // i++;
    // j++;
  }
  console.log(arrSum);
  return Math.max(...arrSum);
}

/* 
### Time Complexity (TC)
  - Outer while loop runs (arr.length - k + 1) times → roughly O(n) iterations.
  - Inner for loop runs k times for each window.
  - So total work = O(n * k).
  - Final Math.max(...arrSum) scans the array of size (n - k + 1) → O(n).
  - Overall TC = O(n * k + n) ≈ O(n * k).

### Space Complexity (SC)
  - arrSum stores one sum per window → size (n - k + 1) → O(n).
  - currentSum is just a scalar → O(1).
  - Overall SC = O(n).

*/

// console.log(maxSubarraySum([1, 4, 2, 10, 23, 3, 1, 0, 20], 4));
// console.log(maxSubArraySum_([100, 200, 300, 400], 2));
// console.log(maxSubarraySum([100, 200, 300, 400], 2));

function maxSubArraySum_slidingWindow(arr, k) {
  // let i = 0;
  // let j = k;
  // let maxSum = -Infinity;
  // while (j <= arr.length) {
  //   let temp = 0;
  //   for (let n = i; n < j; n++) {
  //     temp += arr[n];
  //   }
  //   maxSum = Math.max(maxSum,temp);
  //   i++;
  //   j++;
  // }
  // return maxSum;
  // little optimized solution
  // let i = 0;
  // let j = k - 1;
  // let maxSum = 0;
  // let temp = 0;
  // while (j < arr.length) {
  //   for (let n = i; n <= j; n++) {
  //     temp += arr[n];
  //   }
  //   if (temp > maxSum) {
  //     maxSum = temp;
  //   }
  //   temp = 0;
  //   i++;
  //   j++;
  // }
  // return maxSum;
  //
}

// console.log(maxSubArraySum_slidingWindow([100, 200, 300, 400], 2));
// console.log(maxSubArraySum_slidingWindow([1, 4, 2, 10, 23, 3, 1, 0, 20],4));

function maxSum(arr, k) {
  let low = 0;
  let high = k - 1; // fixed window
  let sum = 0;
  let res = 0;
  for (let i = low; i <= high; i++) {
    sum += arr[i];
  }

  while (high < arr.length) {
    res = Math.max(res, sum);
    // shifting the window
    low++;
    high++;

    if (high === arr.length) break;
    // finding info/data -> sum of new window
    sum = sum - arr[low - 1];
    sum = sum + arr[high];
  }

  return res;
}

// TC: O(n) and  SC: O(1)

// console.log(maxSum([100,200,300,400],2));

var minSubArrayLen = function (target, nums) {
  let low = 0;
  let high = 0;
  let sum = 0;
  let count = 0;
  while (high < nums.length) {
    if (sum >= target) break;
    sum += nums[low];
    low++;
    high++;
  }
  return high;
};

console.log(minSubArrayLen(7, [2, 3, 1, 2, 4, 3]));
console.log(minSubArrayLen(11, [1, 2, 3, 4, 5]));
