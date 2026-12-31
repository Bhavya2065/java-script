// LeetCode #242 - Valid Anagram
// Problem: https://leetcode.com/problems/valid-anagram/
// Approach 1: Two frequency maps; compare the count of every key.
// Approach 2: One frequency map; increment for s, decrement for t.
// Both: O(n) average time | O(1) auxiliary space for 26 lowercase letters.
// Remember: A key can still exist even when its remaining count is zero.

/**
 * @param {string} s
 * @param {string} t
 * @return {boolean}
 */

// // Aproach 1
// var isAnagram = function(s, t) {
//     if(s.length !== t.length) return false

//     const map1 = new Map()
//     const map2 = new Map()
//     let count = 1;

//     for (let i = 0; i < s.length; i++) {
//         if(map1.has(s[i])){
//             count = map1.get(s[i]);
//             map1.set(s[i], count + 1)
//         }else{
//             map1.set(s[i], 1)
//         }

//         if(map2.has(t[i])){
//             count = map2.get(t[i]);
//             map2.set(t[i], count + 1)
//         }else{
//             map2.set(t[i], 1)
//         }
//     }

//     if(map1.size !== map2.size) return false;
//     for (const [key, value] of map1) {
//         if(value !== map2.get(key)) return false
//     }
//     return true
// };

// Aproach 2
var isAnagram = function (s, t) {
  if (s.length !== t.length) return false;

  const map = new Map();
  let count = 1;

  for (let i = 0; i < s.length; i++) {
    if (map.has(s[i])) {
      count = map.get(s[i]);
      map.set(s[i], count + 1);
    } else {
      map.set(s[i], 1);
    }
  }

  for (let i = 0; i < t.length; i++) {
    if (!map.has(t[i])) return false;
    count = map.get(t[i]);
    if (count === 0) return false;
    map.set(t[i], count - 1);
  }
  return true;
};

console.log(isAnagram("anagram", "nagaram"));
console.log(isAnagram("rat", "car"));
console.log(isAnagram("malum", "malun"));
console.log(isAnagram("aba", "bab"));

