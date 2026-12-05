const colors = 'roygbv'

export function execute(input) {
  input = input.split('\n')
  let amount = 0

  input.forEach(barcode => {
    for (let patternLength = 1; patternLength <= barcode.length; patternLength++) {
      console.log(barcode, patternLength)
      if (hasMatch(barcode, patternLength)) {
        amount += patternLength
        break
      }
    }
  })

  return amount
}

function hasMatch(barcode, patternLength, pattern = '', patternIndex = 0) {
  if (patternLength === pattern.length) {
    return checkBarcode(barcode, pattern)
  }

  if (barcode[patternIndex] !== '?') {
    return hasMatch(barcode, patternLength, pattern + barcode[patternIndex], patternIndex + 1)
  }

  for (let colorIndex = 0; colorIndex < colors.length; colorIndex++) {
    if (hasMatch(barcode, patternLength, pattern + colors[colorIndex], patternIndex + 1)) {
      return true
    }
  }

  return 0
}

function checkBarcode(barcode, pattern) {
  const patternResult = pattern.repeat(Math.ceil(barcode.length / pattern.length)).slice(0, barcode.length)

  for (let barcodeIndex = 0; barcodeIndex < barcode.length; barcodeIndex++) {
    if (barcode[barcodeIndex] !== '?' && barcode[barcodeIndex] !== patternResult[barcodeIndex]) {
      return false
    }
  }

  return true
}
