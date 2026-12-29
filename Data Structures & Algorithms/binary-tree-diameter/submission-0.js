/**
 * Definition for a binary tree node.
 * class TreeNode {
 *     constructor(val = 0, left = null, right = null) {
 *         this.val = val;
 *         this.left = left;
 *         this.right = right;
 *     }
 * }
 */

class Solution {
    /**
     * @param {TreeNode} root
     * @return {number}
     */
    diameterOfBinaryTree(root) {
        let d = 0;

        function height(node){
             if(node == null) return 0;
             let l = height(node.left);
             let r = height(node.right);



        d =  Math.max( d , l + r);
        return 1 + Math.max(l , r);
        }


        height(root);
        return d;
       
    }
}
