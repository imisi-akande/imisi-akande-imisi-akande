// Import the Chai assertion library
import { assert } from "chai";

// Import the function to be tested
import reverseString from "../src/reverseString.js";

// Group related test cases
describe("reverseString", () => {
  // Test the function with different string inputs
  it("Reverse a String Test", () => {
    tester("krishan", "nahsirk");
    tester("ultr53o?n", "nortlu");
    tester("ab23c", "cba");
    tester("krish21an", "nahsirk");
  });

  // Helper function to compare actual and expected results
  const tester = (input, expected) => {
    assert.strictEqual(
      reverseString(input),
      expected,
      `For input: ${JSON.stringify(input)}\n`,
    );
  };
});
