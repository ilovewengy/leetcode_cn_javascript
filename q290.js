/*
给定一种规律 pattern 和一个字符串 s ，判断 s 是否遵循相同的规律。

这里的 遵循 指完全匹配，例如， pattern 里的每个字母和字符串 s 中的每个非空单词之间存在着双向连接的对应规律。具体来说：

pattern 中的每个字母都 恰好 映射到 s 中的一个唯一单词。
s 中的每个唯一单词都 恰好 映射到 pattern 中的一个字母。
没有两个字母映射到同一个单词，也没有两个单词映射到同一个字母。
 

示例1:

输入: pattern = "abba", s = "dog cat cat dog"
输出: true
示例 2:

输入:pattern = "abba", s = "dog cat cat fish"
输出: false
示例 3:

输入: pattern = "aaaa", s = "dog cat cat dog"
输出: false
*/

/**
 * @param {string} pattern
 * @param {string} s
 * @return {boolean}
 */
var wordPattern = function(pattern, s) {
    const words = s.trim().split(/\s+/);
    if (pattern.length !== words.length) {
        return false;
    }
    let mapToWords = Object.create(null);
    let mapToPattern = Object.create(null);
    
    
    
    for (let i = 0; i < pattern.length; i++){
        if (mapToWords[pattern[i]]!== undefined && mapToWords[pattern[i]] !== words[i])  {
            console.log ("i is ", i, " line 1: ");
            return false;
        }
        if (mapToPattern[words[i]] !== undefined && mapToPattern[words[i]] !== pattern[i])  {
            console.log("mapToWords is ", mapToWords, ' mapToPattern is ', mapToPattern);
            console.log ("i is ", i, " words[i] is ", words[i], " pattern[i] is ", pattern[i], " line 2: ");
            return false;
        }
        mapToWords[pattern[i]] = words[i];
        mapToPattern[words[i]]     = pattern[i];
        console.log("mapToWords is ", mapToWords, ' mapToPattern is ', mapToPattern);

    } 
    

    return true;

    
};

let pattern = "abba", s = "dog cat cat dog";
pattern = "abba", s = "dog constructor constructor dog";
const result = wordPattern(pattern, s);
console.log("the result is ", result);

