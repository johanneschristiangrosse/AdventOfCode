export function execute(input) {
  const barcode = input.split('\n').join('')
  const amount = 0

  let pattern = ''

  for (let barcodeIndex = 0; barcodeIndex < barcode.length; barcodeIndex++) {
    pattern += barcode[barcodeIndex]
    if (checkBarcode(barcode, pattern)) {
      return pattern.length
    }
  }

  return amount
}

function checkBarcode(barcode, pattern) {
  for (let patternIndex = 0; patternIndex < pattern.length; patternIndex++) {
    if (pattern[patternIndex] === '?') {
      let counter = 0
      while (true) {
        counter++
        const nextMatchOfPatternIndex = barcode[patternIndex + counter * pattern.length]
        if (nextMatchOfPatternIndex === undefined) {
          break
        }

        if (nextMatchOfPatternIndex !== '?') {
          pattern = pattern.split('')
          pattern[patternIndex] = nextMatchOfPatternIndex
          pattern = pattern.join('')
          break
        }
      }
    }
  }
  
  const patternResult = pattern.repeat(Math.ceil(barcode.length / pattern.length)).slice(0, barcode.length)

  for (let barcodeIndex = 0; barcodeIndex < barcode.length; barcodeIndex++) {
    if (barcode[barcodeIndex] !== '?' && patternResult[barcodeIndex] !== '?' && barcode[barcodeIndex] !== patternResult[barcodeIndex]) {
      return false
    }
  }

  return true
}
