/*
如果在将所有大写字符转换为小写字符、并移除所有非字母数字字符之后，短语正着读和反着读都一样。则可以认为该短语是一个 回文串 。

字母和数字都属于字母数字字符。

给你一个字符串 s，如果它是 回文串 ，返回 true ；否则，返回 false 。

 

示例 1：

输入: s = "A man, a plan, a canal: Panama"
输出：true
解释："amanaplanacanalpanama" 是回文串。
示例 2：

输入：s = "race a car"
输出：false
解释："raceacar" 不是回文串。
示例 3：

输入：s = " "
输出：true
解释：在移除非字母数字字符之后，s 是一个空字符串 "" 。
由于空字符串正着反着读都一样，所以是回文串。
*/
/**
 * @param {string} s
 * @return {boolean}
 */
var isPalindrome = function(s) {
    const regulatedStr = s.toLowerCase().replace(/[^a-z0-9]/g,'');
    console.log('regulatedstr is ', regulatedStr);
    for (let i = 0; i < regulatedStr.length; i++) {
        //console.log("from left: ", regulatedStr[i]);
        //console.log("from right: ", regulatedStr[regulatedStr.length-i-1]);
        if (regulatedStr[i] !== regulatedStr[regulatedStr.length-i-1]) {
            return false;
        }
    }
    return true;    
};

let s = "A man, a plan, a canal: Panama";
result = isPalindrome(s);
console.log("result is ", result);
