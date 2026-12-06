/** @param {string} input */
export function execute(input) {
  const lights = input
    .split('\n')
    .map(row => ({
      value: Number(row.slice(0, row.indexOf('-'))),
      connections: row.slice(row.indexOf('-') + 1).split(',').map(value => Number(value)),
    }))

  for (let lightIndex = 0; lightIndex < lights.length; lightIndex++) {
    for (let connectionIndex = 0; connectionIndex < lights[lightIndex].connections.length; connectionIndex++) {
      let connection = lights.find(light => light.value === lights[lightIndex].connections[connectionIndex])

      if (!connection) {
        connection = {
          value: lights[lightIndex].connections[connectionIndex],
          connections: [],
        }
        lights.push(connection)
      }

      if (!connection.connections.includes(lights[lightIndex].value)) {
        connection.connections.push(lights[lightIndex].value)
      }
    }
  }

  let target = lights.find(light => light.connections.length === 2)
  target.coordinates = { x: 0, y: 0 }
  const grit = [ [ target ] ]
  const edgeLength = Math.sqrt(lights.length)

  for (let index = 1; index < edgeLength; index++) {
    const nextTarget = lights.find(light => light.connections.includes(target.value) && !light.coordinates && light.connections.length === ((index === (edgeLength - 1)) ? 2 : 3))
    nextTarget.coordinates = { x: target.coordinates.x + 1, y: 0 }
    grit[nextTarget.coordinates.y][nextTarget.coordinates.x] = nextTarget
    target = nextTarget
  }

  for (let rowIndex = 1; rowIndex < edgeLength; rowIndex++) {
    grit.push([])
    grit[rowIndex - 1].forEach((light, columnIndex) => {
      grit[rowIndex][columnIndex] = lights.find(targetLight => targetLight.connections.includes(light.value) && !targetLight.coordinates)
      grit[rowIndex][columnIndex].coordinates = { x: columnIndex, y: rowIndex }
    })
  }

  const result1 = { x: 47, y: 30 }
  const result2 = { x: 29, y: 59 }
  const result3 = { x: 56, y: 35 }
  const targetValue = 2026

  const coordinates1 = lights.find(x => x.value === 1).coordinates
  const coordinates2 = lights.find(x => x.value === 2).coordinates
  const coordinates3 = lights.find(x => x.value === 3).coordinates
  const coordinates4 = lights.find(x => x.value === targetValue).coordinates

  for (let switchX = 0; switchX < 2; switchX++) {
    for (let switchY = 0; switchY < 2; switchY++) {
      for (let switchXY = 0; switchXY < 2; switchXY++) {
        const diff1 = {
          x: (switchXY ? result1.y : result1.x) - coordinates1.x * (switchX === 1 ? -1 : 1),
          y: (switchXY ? result1.x : result1.y )- coordinates1.y * (switchY === 1 ? -1 : 1),
        }
        const diff2 = {
          x: (switchXY ? result2.y : result2.x) - coordinates2.x * (switchX === 1 ? -1 : 1),
          y: (switchXY ? result2.x : result2.y) - coordinates2.y * (switchY === 1 ? -1 : 1),
        }
        const diff3 = {
          x: (switchXY ? result3.y : result3.x) - coordinates3.x * (switchX === 1 ? -1 : 1),
          y: (switchXY ? result3.x : result3.y) - coordinates3.y * (switchY === 1 ? -1 : 1),
        }

        if (
          diff1.x === diff2.x && diff2.x === diff3.x
          &&
          diff1.y === diff2.y && diff2.y === diff3.y
        ) {
          const result4 = {
            x: (switchXY ? coordinates4.y :coordinates4.x) * (switchX === 1 ? -1 : 1) + diff1.x,
            y: (switchXY ? coordinates4.x :coordinates4.y) * (switchY === 1 ? -1 : 1) + diff1.y,
          }
          return `${result4.x},${result4.y}`
        }
      }
    }
  }
}