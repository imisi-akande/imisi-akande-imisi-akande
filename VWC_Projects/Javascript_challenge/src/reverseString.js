const reverseString = (str) =>
  // Remove numbers, spaces, and special characters, g = global match, i = case-insensitive match
  str
    .replace(/[^a-z]/gi, "")
    // Convert the string into an array of individual characters
    .split("")
    // Reverse the order of the characters in the array
    .reverse()
    // Combine the reversed characters back into a string
    .join("");

// Call the function with "Hello" and display the result
console.log(reverseString("Hello"));

// Export the function so it can be used in the test file
export default reverseString;
