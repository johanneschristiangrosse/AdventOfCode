export function execute(input) {
  const way = 'roygbv'
  let distance = 0
  let currentPosition = 0

  console.log(
    distance,
    currentPosition,
  )
  for (let index = 0; index < input.length; index++) {
    const nextPosition = way.indexOf(input[index])
    const currentDistance = (currentPosition < nextPosition ? 0 : 6) + nextPosition - currentPosition
    distance += currentDistance
    currentPosition += currentDistance 
    currentPosition -= (currentPosition > 5 ? 6 : 0)
    console.log(
      nextPosition,
      currentDistance,
      distance,
      currentPosition,
    )
  }

  return distance
}
