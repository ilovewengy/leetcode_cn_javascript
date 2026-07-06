/*
给定两个字符串 s 和 t ，编写一个函数来判断 t 是否是 s 的 字母异位词。

 

示例 1:

输入: s = "anagram", t = "nagaram"
输出: true
示例 2:

输入: s = "rat", t = "car"
输出: false
 

提示:

1 <= s.length, t.length <= 5 * 104
s 和 t 仅包含小写字母
*/

/**
 * @param {string} s
 * @param {string} t
 * @return {boolean}
 */
var isAnagram = function(s, t) {
    if (s.length !== t.length) return false;

    const map = {};
    for (const c of s) {
        map[c] = (map[c] || 0) + 1;
    }
    for(const c of t) {
        if(map[c]===undefined || map[c] === 0) return false;
        map[c]--;
    }
    return true;


    
};
let s = "anagram", t = "nagaram";
const result = isAnagram(s, t);
console.log("the result is ", result);