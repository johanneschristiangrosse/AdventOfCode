export function execute(input) {
  input = input.split('\n')

  const yLength = input.length
  const xLength = input[0].length
  const shortSize = Math.min(yLength, xLength)
  let count = 0

  for (let size = 1; size < shortSize; size++) {
    for (let rotation = 0; rotation < size; rotation++) {
      for (let y = 0; y < yLength - size; y++) {
        for (let x = 0; x < xLength - size; x++) {
          if ( input[y                  ][x        + rotation] === '#'
            && input[y + size - rotation][x                  ] === '#'
            && input[y        + rotation][x + size           ] === '#'
            && input[y + size           ][x + size - rotation] === '#') {
            count++
          }
        }
      }
    }
  }

  return count
}
