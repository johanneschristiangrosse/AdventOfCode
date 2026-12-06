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

  const edgeLengthMiddle = Math.sqrt(lights.length) / 2 + 0.5
  let target = lights.find(light => light.connections.length === 2)

  for (let index = 1; index < edgeLengthMiddle; index++) {
    const first = lights.find(light => light.value === target.connections[0])
    const second = lights.find(light => light.value === target.connections[1])
    first.connections.splice(first.connections.indexOf(target.value), 1)
    second.connections.splice(second.connections.indexOf(target.value), 1)
    target = lights.find(light => light.value === first.connections.find(light => second.connections.includes(light)))
    target.connections.splice(target.connections.indexOf(first.value), 1)
    target.connections.splice(target.connections.indexOf(second.value), 1)
  }
  
  return target.value
}