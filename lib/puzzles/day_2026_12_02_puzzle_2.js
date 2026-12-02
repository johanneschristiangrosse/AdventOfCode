export function execute(input) {
  const way = 'rvbgyo'
  let distance = 0
  let lastIndex = 0

  for (let index = 0; index < way.length; index++) {
    const matches = input.match(new RegExp(way[index], 'g'))
    
    if (matches === null)
      continue

    distance += matches.length * 6 - (index - lastIndex)
    lastIndex = index
  }

  return distance
}
