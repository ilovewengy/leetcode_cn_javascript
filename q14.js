/*
编写一个函数来查找字符串数组中的最长公共前缀。

如果不存在公共前缀，返回空字符串 ""。

 

示例 1：

输入：strs = ["flower","flow","flight"]
输出："fl"
示例 2：

输入：strs = ["dog","racecar","car"]
输出：""
解释：输入不存在公共前缀。
 

提示：

1 <= strs.length <= 200
0 <= strs[i].length <= 200
strs[i] 如果非空，则仅由小写英文字母组成
*/

/**
 * @param {string[]} strs
 * @return {string}
 */
var longestCommonPrefix = function(strs) {
    let count = 0;
    let result = "";
    outerLoop: for (let i = 0 ; i < strs[0].length; i ++) {
        for (let j = 1; j < strs.length; j ++ ) {
            if (strs[0][i] !== strs[j][i] ) {
                break outerLoop; 

            }
        }
        count ++ ; 
        result +=strs[0][i];
    }
    return result;
    
    
};

strs = ["flower","flow","flight"]
const result = longestCommonPrefix(strs);
console.log("the result is ", result);