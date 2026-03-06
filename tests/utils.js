export function rgbStringToHex(rgbString) {
  // Extract numbers using a regular expression
  const rgbValues = rgbString.match(/\d+/g).map(Number);

  // Convert the RGB values to HEX
  const toHex = (value) => value.toString(16).padStart(2, '0');

  // Combine the HEX values
  return `#${toHex(rgbValues[0])}${toHex(rgbValues[1])}${toHex(rgbValues[2])}`;
}

/**
 * @returns {number}
 */
export function pixelStringToNumber(pixelString) {
  return Number(pixelString.replace('px', ''));
}

/**
 * @returns {{left: number, right: number, top: number, bottom: number}}
 */
export function getMargin(style) {
  return {
    left: pixelStringToNumber(style.marginLeft),
    right: pixelStringToNumber(style.marginRight),
    top: pixelStringToNumber(style.marginTop),
    bottom: pixelStringToNumber(style.marginBottom),
  }
}

/**
 * @returns {{width: number, style: 'none' | 'solid' | 'dashed' | 'dotted'}}
 */
export function getBorder(style) {
  return {
    width: pixelStringToNumber(style.borderWidth),
    style: style.borderStyle,
  }
}

export function getOutline(style) {
  return {
    width: pixelStringToNumber(style.outlineWidth),
    offset: pixelStringToNumber(style.outlineOffset),
  }
}

/**
 * @returns {{left: number, right: number, top: number, bottom: number}}
 */
export function getPadding(style) {
  return {
    left: pixelStringToNumber(style.paddingLeft),
    right: pixelStringToNumber(style.paddingRight),
    top: pixelStringToNumber(style.paddingTop),
    bottom: pixelStringToNumber(style.paddingBottom),
  }
}

/**
 * @returns {{background: string, border: string, outline: string, text: string}}
 */
export function getColors(style) {
  return {
    background: rgbStringToHex(style.backgroundColor),
    border: rgbStringToHex(style.borderColor),
    outline: rgbStringToHex(style.outlineColor),
    text: rgbStringToHex(style.color),
  }
}
