/*
给你一个字符串 s，由若干单词组成，单词前后用一些空格字符隔开。返回字符串中 最后一个 单词的长度。

单词 是指仅由字母组成、不包含任何空格字符的最大子字符串。

 

示例 1：

输入：s = "Hello World"
输出：5
解释：最后一个单词是“World”，长度为 5。
示例 2：

输入：s = "   fly me   to   the moon  "
输出：4
解释：最后一个单词是“moon”，长度为 4。
示例 3：

输入：s = "luffy is still joyboy"
输出：6
解释：最后一个单词是长度为 6 的“joyboy”。
*/

/**
 * @param {string} s
 * @return {number}
 */
var lengthOfLastWord = function(s) {
    let flag = 0, count = 0, saved_value = 0;
    for(let i = 0; i < s.length; i++){
        if (s[i] === ' ' && count === 0) {
            flag = 1;
        }
        if (s[i] === ' ' && count > 0) {
            flag = 1;
            saved_value = count ;
            count = 0;
        }
        //if (flag === 1 && s[i] !== ' ') {
        if (s[i] !== ' ') {
            count ++;
            saved_value = count;
        }
        console.log(count);

    }
    return saved_value;    
};

let s = "luffy is still joyboy";
 s = "   fly me   to   the moon  ";
// s = "a" ;
const result = lengthOfLastWord(s);
console.log("result is ", result);