// LeetCode #2726 - Calculator with Method Chaining
// Problem: https://leetcode.com/problems/calculator-with-method-chaining/
// Approach: Maintain result state in a class and return this to chain methods.
// Complexity: O(1) per basic arithmetic operation; O(1) state space (exponentiation cost depends on operands).

class Calculator {

    /** 
     * @param {number} value
     */
    constructor(value) {
        this.result = value;
    }

    /** 
     * @param {number} value
     * @return {Calculator}
     */
    add(value) {
        this.result += value;
        return this
    }

    /** 
     * @param {number} value
     * @return {Calculator}
     */
    subtract(value) {
        this.result -= value;
        return this
    }

    /** 
     * @param {number} value
     * @return {Calculator}
     */
    multiply(value) {
        this.result *= value
        return this
    }

    /** 
     * @param {number} value
     * @return {Calculator}
     */
    divide(value) {
        if (value == 0) {throw new Error("Division by zero is not allowed") }
        else { this.result /= value; }
        return this
    }

    /** 
     * @param {number} value
     * @return {Calculator}
     */
    power(value) {
        this.result = this.result ** value
        return this
    }

    /** 
     * @return {number}
     */
    getResult() {
        return this.result
    }
}

console.log(new Calculator(10).add(5).subtract(7).getResult());