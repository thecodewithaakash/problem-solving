/* 
### Approach 
- Current:Array / Simulation
- Suggested: Array / Two Pointers / Bit Manipulation / Simulation
- Key Idea: Matrix manipulation involving row reversal and bitwise inversion.
*/

// var flipAndInvertImage = function(image) {
//     for (let row = 0; row < image.length; row++) {
//        image[row] = image[row].reverse();
//     }

//     for (let j = 0; j < image.length; j++) {
//         for (let i = 0; i < image[j].length; i++) {
//             // console.log(image[j][i]);
//             if(image[j][i] === 0){
//                 image[j][i] = 1;
//             }else{
//                image[j][i] = 0; 
//             }
//         }
//     }
//     return image;
// };

// console.log(flipAndInvertImage([[1,1,0],[1,0,1],[0,0,0]]));
// console.log(flipAndInvertImage([[1,1,0,0],[1,0,0,1],[0,1,1,1],[1,0,1,0]]));


// optimized way: two pointer
var flipAndInvertImage = function(image) {
        

    for (let j = 0; j < image.length; j++) {
        for (let i = 0; i < image[j].length; i++) {
            if(image[j][i] === 0){
                image[j][i] = 1;
            }else{
               image[j][i] = 0; 
            }
        }
    }

    return image;
};

// console.log(flipAndInvertImage([[1,1,0],[1,0,1],[0,0,0]]));

var isPalindrome = function(s) {
      //   const clean = s.toLowerCase().replace(/[^a-z0-9]/g,"");
    //   return clean === [...clean].reverse().join("")

       const clean = s.toLowerCase().replace(/[^a-z0-9]/g,"")
      const arr = clean.split('')
      
      let i = 0;
      let j = arr.length - 1;

      while(i < j){
        let temp = arr[i];
        arr[i] = arr[j]
        arr[j] = temp;
        i++;
        j--;
      }

      let reversePalindrome =  arr.join("");;
      if(reversePalindrome === clean) return true;
      return false;
};

// console.log(isPalindrome("A man, a plan, a canal: Panama"));
// console.log(isPalindrome("race a car"));

// function isPalindrome(s) {
//     const clean = s.toLowerCase().replace(/[^a-z0-9]/g,"");
//     const str = [...clean];
   
//     let i = 0;
//     let j = str.length - 1;
//     while(i < j){
//         let temp = str[i]
//         str[i] = str[j];
//         str[j]  = temp;
//         i++;
//         j--;
//     }
//     return str.join("") === clean;
// };


/**
 * @param {string} s
 * @return {boolean}
 */
var isPalindrome = function(s) {
    let left = 0;
    let right = s.length - 1;

    while (left < right) {
        while (left < right && !isAlphaNumeric(s[left])) {
            left++;
        }

        while (left < right && !isAlphaNumeric(s[right])) {
            right--;
        }

        if (s[left].toLowerCase() !== s[right].toLowerCase()) {
            return false;
        }

        left++;
        right--;
    }

    return true;
};

function isAlphaNumeric(ch) {
    const code = ch.charCodeAt(0);

    return (
        (code >= 48 && code <= 57) || // 0-9
        (code >= 65 && code <= 90) || // A-Z
        (code >= 97 && code <= 122)   // a-z
    );
}

/**
 * @param {string} s
 * @return {boolean}
 */
var isPalindrome = function(s) {
    const str = s.toLowerCase().replace(/[^a-z0-9]/g, "");

    let left = 0;
    let right = str.length - 1;

    while (left < right) {
        if (str[left] !== str[right]) {
            return false;
        }
        left++;
        right--;
    }

    return true;
};