/** @param {string} input */
export function execute(input) {
  const buttons = input
    .split(' ')
    .map(pattern => pattern.slice(1, pattern.length - 1))
    .map(pattern => {
      return GetButton(pattern, /^(\d+)$/       , (matches) => (result) => result * 10 + Number(matches[1]))
          ?? GetButton(pattern, /^\*(\d+)$/     , (matches) => (result) => result * Number(matches[1]))
          ?? GetButton(pattern, /^\/(\d+)$/     , (matches) => (result) => Math.floor(result / Number(matches[1])))
          ?? GetButton(pattern, /^(\d+)->(\d+)$/, (matches) => (result) => Number(result.toString().split(Number(matches[1])).join(Number(matches[2]))))
          ?? GetButton(pattern, /^oct$/         , (       ) => (result) => Number(result.toString(8)))
          ?? GetButton(pattern, /^bksp$/        , (       ) => (result) => Math.floor(result / 10))
    })
  
  const singleResults = [ 0 ]

  while (true) {
    let newSingleResults = []
    for (let singleResultsIndex = 0; singleResultsIndex < singleResults.length; singleResultsIndex++) {
      for (let buttonIndex = 0; buttonIndex < buttons.length; buttonIndex++) {
        // console.log(singleResultsIndex, singleResults)
        const result = buttons[buttonIndex](singleResults[singleResultsIndex])
        if (!singleResults.includes(result) && !newSingleResults.includes(result) && result < 10000) {
          newSingleResults.push(result)
        }
      }
    }

    if (newSingleResults.length === 0 || singleResults.length === 10000) {
      break
    }
    singleResults.push(...newSingleResults)
    newSingleResults = []
  }

  return singleResults
    .filter((value, index, list) => list.indexOf(value) === index)
    .reduce((a, b) => a + b)
}

function GetButton(button, regex, operation) {
  const matches = button.match(regex)
  if (matches) {
    return operation(matches)
  }
  return null
}