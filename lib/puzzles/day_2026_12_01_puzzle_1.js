export function execute(input) {
  input = input.split('\n').map(row => Number(row))
  const items = Array
    .from(Map.groupBy(input, value => value))
    .map( group => ({ value: group[0], count: group[1].length }))
    .sort((first, second) => first.count < second.count ? 1 : -1)
    .map(item => item.value)
  return items[0] * items[1] * items[2]
}
