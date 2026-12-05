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
  
  const result = buttons
    .map(button1 => {
      const result1 = button1(0)
      return buttons.map(button2 => {
        const result2 = button2(result1)
        return buttons.map(button3 => {
          return button3(result2)
        })
      })
    })
    .reduce((a, b) => a.concat(b))
    .reduce((a, b) => a.concat(b))
    .filter((value, index, list) => list.indexOf(value) === index)
    .reduce((a, b) => a + b)

  return result
}

function GetButton(button, regex, operation) {
  const matches = button.match(regex)
  if (matches) {
    return operation(matches)
  }
  return null
}