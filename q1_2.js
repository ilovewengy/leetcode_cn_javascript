/*
给定一个整数数组 nums 和一个整数目标值 target，请你在该数组中找出 和为目标值 target  的那 两个 整数，并返回它们的数组下标。

你可以假设每种输入只会对应一个答案，并且你不能使用两次相同的元素。

你可以按任意顺序返回答案。

 

示例 1：

输入：nums = [2,7,11,15], target = 9
输出：[0,1]
解释：因为 nums[0] + nums[1] == 9 ，返回 [0, 1] 。
示例 2：

输入：nums = [3,2,4], target = 6
输出：[1,2]
示例 3：

输入：nums = [3,3], target = 6
输出：[0,1]
*/

/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number[]}
 */
var twoSum = function(nums, target) {
    let map = {};
    for(let i=0;i<nums.length;i++){
        map[nums[i]] = i;
    }
    console.log("map is ", map, " target is ", target);
    const count = Object.keys(map).length;
    console.log("count is ", count);
    
    if (count < nums.length && map[target/2]) {
        console.log("duplicate entries in the array. target/2 is ", target/2, " array is ", nums);
        let j=0, result = [];

        for(let i=0;i<nums.length;i++){
            if (nums[i] === target/2) {
                j++;
                result.push(i);
                console.log("j is ", j, " result is ", result);
                
            }
            if (nums[i] === target/2 && j===2){
                return result;
            }
            
        }
        
    }
    for(let i=0;i<nums.length;i++){
        console.log('the value is ', target-nums[i]);
        if (map[target-nums[i]] !== undefined && map[target-nums[i]] !== i) {
            return [i, map[target-nums[i]]];
        }        
    }    
};

let nums = [2,7,11,15], target = 9;
nums=[3,3],target=6;
nums=[-3,4,3,90], target=0;
nums=[-1,-2,-3,-4,-5], target=-8;
nums=[2,3,3,4], target=7 ;
nums = [1,4,1,3], target = 5;
nums = [2, 11, 7, 2], target = 9;
nums = [7, 2, 2, 11], target = 9;
const value = twoSum(nums, target);
console.log("the value is ", value);
