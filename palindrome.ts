// "madam" is a palindrome
//check if the word is a palindrome
// O(3n) = O(n)
const isPalindrome = (str: string): boolean=>{
  return str === str.split("").reverse().join("")
}

// O(n)
const recursivePalindrome = (str: string): boolean =>{
  if(str.length <= 1) return true // O(1)
  if(str.length === 2) return str[0] === str[1] // O(1)
  if(str[0] === str.slice(-1)) { // O(1)
    return recursivePalindrome(str.slice(1,-1)) // O(n)
  }
  return false
}

// console.log(isPalindrome('madam'))
// console.log(isPalindrome('aaaaaaaeaaaaa'))

console.log(recursivePalindrome('madam'))
console.log(recursivePalindrome('aaaaaaaeaaaaa'))