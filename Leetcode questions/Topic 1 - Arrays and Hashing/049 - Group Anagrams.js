// LeetCode #49 - Group Anagrams
// Problem: https://leetcode.com/problems/group-anagrams/
// Approach: Sort each word to form a key, then group original words in a Map.
// Complexity: O(n k log k) average time; O(n k) worst-case space including grouped result.
// n = number of words, k = maximum word length.

/**
 * @param {string[]} strs
 * @return {string[][]}
 */
var groupAnagrams = function (strs) {
  const map = new Map();
  for (let i = 0; i < strs.length; i++) {
    let sortedstr = strs[i].split("").sort().join("");
    if (map.has(sortedstr)) {
      let newArr = map.get(sortedstr);
      newArr.push(strs[i]);
      map.set(sortedstr, newArr);
    } else {
      map.set(sortedstr, [strs[i]]);
    }
  }

  return [...map.values()];
};

console.log(groupAnagrams(["eat", "tea", "tan", "ate", "nat", "bat"]));
console.log(groupAnagrams([""]));
console.log(groupAnagrams(["a"]));