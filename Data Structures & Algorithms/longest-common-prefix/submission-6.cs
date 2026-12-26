public class Solution {
    public string LongestCommonPrefix(string[] strs) {
        if (strs == null || strs.Length == 0) {
            return "";
        }

        // loop through first word
        for (int i = 0; i < strs[0].Length; i++) {
            char c = strs[0][i];

            // loop through all strings 
            foreach (string str in strs) {
                if (i >= str.Length || str[i] != c) {
                    return strs[0].Substring(0, i);
                }
            }
        }

        return strs[0];
    }
}