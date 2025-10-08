// "madam" is a palindrome
//check if the word is a palindrome

const isPalindrome = (str: string): boolean=>{
  return str === str.split("").reverse().join("")
}

const recursivePalindrome = (str: string): boolean =>{
  if(str.length <= 1) return true
  if(str.length === 2) return str[0] === str[1]
  if(str[0] === str.slice(-1)) {
    return recursivePalindrome(str.slice(1,-1))
  }
  return false
}

// console.log(isPalindrome('madam'))
// console.log(isPalindrome('aaaaaaaeaaaaa'))

console.log(recursivePalindrome('madam'))
console.log(recursivePalindrome('aaaaaaaeaaaaa'))