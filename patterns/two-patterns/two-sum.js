/* 
### Now how to know this question will solved using "two pointer" or not ?
- is this question -> Array/Linked list ? yes, Array
- is array is sorted ? yes
- we have to return pair of sum === target.
- then use "two pointer"
*/

//  Brute force approach
// function twoSum(arr, target) {
//   for (let i = 0; i < arr.length; i++) {
//     if (arr[i] + arr[i + 1] === target) {
//       return [i, i + 1];
//     }
//   }
//   return [];
// }

// brute force
// function twoSum(arr,target){
//     for (let i = 0; i < arr.length; i++) {
//        for (let j = 1; j < arr.length; j++) {
//         if(arr[i] + arr[j] === target){
//             return [i,j]
//         }
//        }
//     }
//     return []
// }

// little better optimized solution
function twoSum(arr, target) {
  const map = new Map();
  for (let i = 0; i < arr.length; i++) {
    const complement = target - arr[i];

    if (map.has(complement)) {
      return [map.get(complement) + 1, i + 1];
    }
    map.set(arr[i], i);
  }
  return [];
}

// console.log(twoSum([2, 7, 11, 15], 9));
// console.log(twoSum([7,11,2,15],9));



// give me list of  those Data structures which used heavily to solving dsa problems like set,hashmap in js ? i am able to solve any leetcode questions in js where that give DS required to use ? 