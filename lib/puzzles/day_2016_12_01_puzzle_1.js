export function execute(input) {
  const direction = { north: 1, east: 0 }
  let distanceNorth = 0
  let distanceEast = 0

  input.split(', ').forEach(instruction => {
    if (direction.north !== 0) {
      direction.east = direction.north * (instruction[0] === 'R' ? 1 : -1)
      direction.north = 0
      distanceEast += Number((instruction).slice(1)) * direction.east
    } else {
      direction.north = direction.east * (instruction[0] === 'L' ? 1 : -1)
      direction.east = 0
      distanceNorth += Number((instruction).slice(1)) * direction.north
    }
  })

  return Math.abs(distanceNorth) + Math.abs(distanceEast)
}
