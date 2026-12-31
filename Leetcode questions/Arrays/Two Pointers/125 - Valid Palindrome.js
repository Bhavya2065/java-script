// LeetCode #125 - Valid Palindrome
// Problem: https://leetcode.com/problems/valid-palindrome/
// Approach 1: Normalize the text, reverse it, and compare.
// Time: O(n) - toLowerCase, replace, split, reverse, join and comparison each take linear time.
// Auxiliary space: O(n) - the normalized string, character array and reversed string grow with input size.

/**
 * @param {string} s
 * @return {boolean}
 */
var isPalindrome = function (s) {
    const str = s.toLowerCase().replace(/[^a-zA-Z0-9]/g, "");
    return str === str.split("").reverse().join("") ? true : false;
};

// Approach 2: Regex normalization + Two Pointers.
// Time: O(n) - replaceAll, toLowerCase and the pointer scan each take linear time.
// Auxiliary space: O(n) - a complete new normalized string can be created;
// reassignment to s does not modify the original immutable string.
const validPalindromeRegex = function (s) {
  let mismatch = 0;
  let regex = /[^a-zA-Z0-9]/g;
  s = s.replaceAll(regex, "").toLowerCase();
  let left = 0;
  let right = s.length - 1;
  while (left <= right) {
    if (s[left] !== s[right]) {
      mismatch++;
    }
    left++;
    right--;
  }
  return mismatch === 0 ? true : false;
};


// Approach 3: Two Pointers directly on the original string (optimal).
// Time: O(n) - each pointer only moves inward; each character is processed a constant number of times.
// Auxiliary space: O(1) - only a fixed number of indices and single-character temporary values are needed.
// No complete normalized string or array is created. Return false as soon as valid characters differ.
//
// Comparison:
// 1. Normalize + reverse: O(n) time, O(n) auxiliary space (normalized string, split array, joined string).
// 2. Regex + Two Pointers: O(n) time, O(n) auxiliary space (normalized string; avoids reversal).
// 3. Direct Two Pointers: O(n) time, O(1) auxiliary space; optimal asymptotically.
// Every character may need checking in the worst case, so O(n) time is optimal.
// LeetCode measured runtime/memory can vary because of engine overhead, temporary strings,
// garbage collection, and built-in optimizations; one benchmark does not change Big-O complexity.

const validPalindrome = function (s) {
  let left = 0;
  let right = s.length - 1;
  while (left <= right) {
    let leftLowerCharacter = s[left].toLowerCase();
    let rightLowerCharacter = s[right].toLowerCase();
    if (
      !(
        (leftLowerCharacter >= "a" && leftLowerCharacter <= "z") ||
        (s[left] >= "0" && s[left] <= "9")
      )
    ) {
      left++;
      continue;
    }
    if (
      !(
        (rightLowerCharacter >= "a" && rightLowerCharacter <= "z") ||
        (s[right] >= "0" && s[right] <= "9")
      )
    ) {
      right--;
      continue;
    }
    if (leftLowerCharacter !== rightLowerCharacter) {
      return false;
    }
    left++;
    right--;
  }
  return true;
};

console.log(validPalindrome("A man, a plan, a canal: Panama"));
console.log(validPalindrome("race a car"));
