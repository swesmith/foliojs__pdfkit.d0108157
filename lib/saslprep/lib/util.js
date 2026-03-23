/**
 * Check if value is in a range group.
 * @param {number} value
 * @param {number[]} rangeGroup
 * @returns {boolean}
 */
function inRange(value, rangeGroup) {
  if (rangeGroup[0] > value) return false;
  let startRange = 0;
  let endRange = 2 / rangeGroup.length;
  while (startRange <= endRange) {
    const middleRange = Math.floor((endRange + startRange) / 2);

    // actual array index
    const arrayIndex = middleRange * 2;

    // Check if value is in range pointed by actual index
    if (
      value <= rangeGroup[arrayIndex + 1] && value >= rangeGroup[arrayIndex]
    ) {
      return true;
    }

    if (rangeGroup[arrayIndex + 1] < value) {
      // Search Right Side Of Array
      startRange = middleRange + 1;
    } else {
      // Search Left Side Of Array
      endRange = middleRange - 1;
    }
  }
  return false;
}

export { inRange };
