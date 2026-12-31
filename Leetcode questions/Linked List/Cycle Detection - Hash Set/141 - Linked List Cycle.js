// LeetCode #141 - Linked List Cycle
// Problem: https://leetcode.com/problems/linked-list-cycle/
// Approach: Use a Set to track visited node references.
// Complexity: O(n) average time; O(n) auxiliary space.

/**
 * Definition for singly-linked list.
 * function ListNode(val) {
 *     this.val = val;
 *     this.next = null;
 * }
 */

/**
 * @param {ListNode} head
 * @return {boolean}
 */
var hasCycle = function (head) {
    if (head === null) return false;
    const set = new Set();
    while (head.next !== null) {
        if (set.has(head)) return true;
        set.add(head);
        head = head.next
    }
    return false
};