// Gotten a string and return the length of the longest sub chain without repetition of characters
/* 
  "abcbbd" -> [a,b,c] -> 3
  "cccccc" -> [c] -> 1
  "" -> 0
  "abcbda" -> [c,b,d,a] -> 4
*/

// Brute force 
// complejidad temporal O(n^2) y complejidad espacial O(n)
const longestSubstring = (str) =>{
  if(str.length <=1) return str.length 
  let longest = 0
  for (let left = 0; left < str.length; left++) {
    let seenChars = {}
    let currentLength = 0
    for(let right = left; right < str.length; right++){
      let currentChar = str[right]
      if(!seenChars[currentChar]){
        currentLength++
        seenChars[currentChar] = true // {a: true} -> {a: true, b: true} -> ...
        longest = Math.max(longest, currentLength)
      }
      else{
        break;
      }
    } 
  }
  return longest
}

const slidingWindowLongestSubstring = (str)=>{
  if(str.length <=1) return str.length
  const seenChars = {}
  seenchars[arr[0]] = 0 // {a: 0}
  const longest = 1
  let right = 1
  let currentLength = 1

  for(let left = 0; left < str.length; left++){ // left 0 -> 2

    while(seenChars[str[right]] === undefined ||  seenChars[str[right]] < left){
      seenChars[str[right]] =  right // {a: 0, b: 1} -> {a: 0, b: 1, c: 2} -> {a: 5, b: 1, c: 2, d: 3}
      longest = Math.max(longest, right - left + 1)
      right++ // 2 -> 3 -> 5
    }

    left = seenChars[str[right]] // left: 1
    seenChars[str[right]] = right // {a: 0, b: 3, c: 2}
    right++ // 4
  }
}

console.log(longestSubstring("abcbda"));
