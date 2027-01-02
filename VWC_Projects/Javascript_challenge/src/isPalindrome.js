const isPalindrome = (str) =>
  // Convert the string LowerCase if UpperCase characters are found
  // Convert the string into an array of individual characters
  // Reverse the order of the characters in the array
  // Combine the reversed characters back into a string
  str.toLowerCase() === str.toLowerCase().split("").reverse().join("");
//return original === reversed;

// Call the function with "racecar" and display the result
console.log(isPalindrome("racecar"));

// Export the function for unit testing
export default isPalindrome;
