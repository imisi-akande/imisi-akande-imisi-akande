// Import the Chai assertion library
import { assert } from "chai";

// Import the function to be tested
import isPalindrome from "../src/isPalindrome.js";

// Group Palindrome test cases
describe("isPalindrome - Fixed Tests", () => {
  // Test a single-character string
  it("Testing for 'a'", () => assert.strictEqual(isPalindrome("a"), true));

  // Test a lowercase palindrome
  it("Testing for 'aba'", () => assert.strictEqual(isPalindrome("aba"), true));

  // Test a palindrome starting with an uppercase letter
  it("Testing for 'Anna'", () =>
    assert.strictEqual(isPalindrome("Anna"), true));

  // Test a string that is not a palindrome
  it("Testing for 'hello'", () =>
    assert.strictEqual(isPalindrome("hello"), false));

  // Test a three-character palindrome with mixed capitalization
  it("Testing for 'Bob'", () => assert.strictEqual(isPalindrome("Bob"), true));

  // Test a five-character palindrome
  it("Testing for 'Madam'", () =>
    assert.strictEqual(isPalindrome("Madam"), true));

  // Test a palindrome containing uppercase and lowercase letters
  it("Testing for 'KarAk'", () =>
    assert.strictEqual(isPalindrome("KarAk"), true));

  // Test an empty string, which is considered a palindrome
  it("Testing for an empty string", () =>
    assert.strictEqual(isPalindrome(""), true));
});
