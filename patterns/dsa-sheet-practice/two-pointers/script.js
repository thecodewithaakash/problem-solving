var twoSum = function (numbers, target) {
  let i = 0;
  let j = numbers.length - 1;

  while (i < j) {
    if (numbers[i] + numbers[j] > target) {
      j--;
    } else if (numbers[i] + numbers[j] < target) {
      i++;
    } else {
      return [i + 1, j + 1];
    }
  }
  return [];
};

// console.log(twoSum([2,7,11,15],9));

// Q2. https://www.geeksforgeeks.org/problems/segregate-0s-and-1s5106/1

function leftZereos(arr) {
  let i = 0;
  let j = arr.length - 1;
  while (i < j) {
    if (arr[i] === 0 && arr[j] === 0) {
      i++;
    } else if (arr[i] === 1 && arr[j] === 0) {
      let temp = arr[i];
      arr[i] = arr[j];
      arr[j] = temp;
      i++;
      j--;
    } else if (arr[i] === 1 && arr[j] === 1) {
      j--;
    } else {
      i++;
      j--;
    }
  }
  return arr;
}

// console.log(leftZereos([0, 1, 0, 1, 0, 0, 1, 1, 1, 0]));

// ### Q3. Remove duplicates: https://leetcode.com/problems/remove-duplicates-from-sorted-list/description/

var sortedSquares = function (nums) {
  for (let i = 0; i < nums.length; i++) {
    nums[i] = nums[i] * nums[i];
  }

  console.log(nums);

  let i = 0;
  let j = 1;
  while (j < nums.length - 1) {
    if (nums[i] > nums[j]) {
      let temp = nums[i];
      nums[i] = nums[j];
      nums[j] = temp;
      i++;
      j++;
    } else if (nums[i] < nums[j]) {
      i++;
      j++;
    }
  }
  return nums;
};

// console.log(sortedSquares([-5, -3, -2, -1]));

// Q3. 3SUm: https://leetcode.com/problems/3sum/description/
// this just for notes
// var threeSum = function (nums) {
//   // let arr = [];
//   // let i = 0;
//   // let j = 1;
//   // let k = 2;

//   // while (k < nums.length) {
//   //   if (i !== j && i !== k && j !== k) {
//   //     if (nums[i] + nums[j] + nums[k] === 0) {
//   //       arr = [...arr, [nums[i], nums[j], nums[k]]];
//   //     }
//   //   }
//   //   j++;
//   //   k++;
//   // }

//   // return arr;

//   // ### Brute force approach
//   let arr = [];
//   // let seen = new Set()
//   // let unique = []
//   let i = 0;

//   // for (let i = 0; i < nums.length; i++) {
//   for (let j = 1; j < nums.length; j++) {
//     for (let k = 2; k < nums.length; k++) {
//       if (i !== j && i !== k && j !== k) {
//         if (nums[i] + nums[j] + nums[k] === 0) {
//           arr = [...arr, [nums[i], nums[j], nums[k]]];
//         }
//       }
//     }
//     // }
//   }

//   // for (const sub of arr) {
//   //     let key = JSON.stringify(sub);
//   //     if(!seen.has(key)){
//   //       seen.add(key);
//   //       unique.push(sub);
//   //     }
//   // }

//   // let unique = Array.from(
//   //   new Set(arr.map((sub) => JSON.stringify(sub.sort((a, b) => a - b)))),
//   // ).map((str) => JSON.parse(str));

//   // return unique;
// };

var threeSum = function(nums) {
  nums.sort((a, b) => a - b);
  let arr = [];

  for (let i = 0; i < nums.length - 2; i++) {
    if (i > 0 && nums[i] === nums[i - 1]) continue; // skip duplicate i

    let left = i + 1;
    let right = nums.length - 1;

    while (left < right) {
      let sum = nums[i] + nums[left] + nums[right];

      if (sum === 0) {
        arr.push([nums[i], nums[left], nums[right]]);
        left++;
        right--;
        while (left < right && nums[left] === nums[left - 1]) left++;
        while (left < right && nums[right] === nums[right + 1]) right--;
      } else if (sum < 0) {
        left++;
      } else {
        right--;
      }
    }
  }
  return arr;
};


// console.log(threeSum([-1, 0, 1, 2, -1, -4]));
// console.log(threeSum([0, 0, 0]));
// console.log(threeSum([0, 0, 0, 0]));
console.log(threeSum([-100, -70, -60, 110, 120, 130, 160]));
