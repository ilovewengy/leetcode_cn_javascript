/*
给定字符串 s 和 t ，判断 s 是否为 t 的子序列。

字符串的一个子序列是原始字符串删除一些（也可以不删除）字符而不改变剩余字符相对位置形成的新字符串。（例如，"ace"是"abcde"的一个子序列，而"aec"不是）。

进阶：

如果有大量输入的 S，称作 S1, S2, ... , Sk 其中 k >= 10亿，你需要依次检查它们是否为 T 的子序列。在这种情况下，你会怎样改变代码？

致谢：

特别感谢 @pbrother 添加此问题并且创建所有测试用例。

 

示例 1：

输入：s = "abc", t = "ahbgdc"
输出：true
示例 2：

输入：s = "axc", t = "ahbgdc"
输出：false
*/

/**
 * @param {string} s
 * @param {string} t
 * @return {boolean}
 */
var isSubsequence = function(s, t) {
    let count = 0;
    if (s === "" && t === "") {
        return true;
    }
    let j=0;

    for (let i=0;i < s.length; i++){
        for (;j< t.length; ){
            if(s[i]!==t[j]) {

                j++;
            } else {
                console.log("i is ", i, " j is ", j);
                count++;
                j++;
                break;                
            }
        }
    }
    console.log("count is ", count);
    if (count === s.length) {
            return true;
    } else {
        return false;
    }
};

let s = "abc", t = "ahbgdc";
//s = "axc", t = "ahbgdc";
//s ="", t = "";
//s = "acb", t = "ahbgdc";
//s = "aaaaaa", t = "bbaaaa";
const result = isSubsequence(s, t);
console.log ("the result is ", result);
