/*
编写一个算法来判断一个数 n 是不是快乐数。

「快乐数」 定义为：

对于一个正整数，每一次将该数替换为它每个位置上的数字的平方和。
然后重复这个过程直到这个数变为 1，也可能是 无限循环 但始终变不到 1。
如果这个过程 结果为 1，那么这个数就是快乐数。
如果 n 是 快乐数 就返回 true ；不是，则返回 false 。

 

示例 1：

输入：n = 19
输出：true
解释：
1*1 + 9*9 = 82
8*8 + 2*2 = 68
6*6 + 8*8 = 100
1*1 + 0*0 + 0*0 = 1
示例 2：

输入：n = 2
输出：false



*/

/**
 * @param {number} n
 * @return {boolean}
 */
var isHappy = function(n) {
    let cur = n;
    let map = new Map();

    while (true) {
        let total = 0;
        while(cur > 0){
            const d = cur % 10;
            total = d*d + total;
            cur = Math.floor(cur / 10);                        
        }
        if (map.has(total)) {
            return false;
        } 
        map.set(total, true);

        if (total === 1)  {
            return true;
        } else {
            cur = total;
        }
    }
    
};

let n = 19;
n=2;
n=3;
const value = isHappy(n);
console.log("the value is ", value);


