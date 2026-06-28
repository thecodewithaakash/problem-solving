// brute force approach

// var sortedSquares = function(nums) {
//     let ans = []
//     for (let i = 0; i < nums.length; i++) {
//         ans.push(nums[i]*nums[i])
//     }
//     return ans;
// };

// optimized approach
var sortedSquares = function (nums) {
  let ans = [];
  let i = 1;
  let j = 0;
  let temp;
  while(j < nums.length){
    if(nums[j]*nums[j] > nums[i] * nums[i]){
        temp = nums[j];
        nums[j] = nums[i];
        nums[i]  = temp;
    }
    ans.push(nums[j] * nums[j])
    j++;
    i++;
  }
  return ans;
};

console.log(sortedSquares([-7,-3,2,3,11]));

// swap two variables
// let x = 0;
// let y = 1;

// let temp = x;
// x = y;
// y = temp;

// console.log(x,y);
