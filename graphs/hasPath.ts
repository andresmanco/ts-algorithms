const directedGraph = {
  f: ['g', 'i'],
  g: ['h'],
  h: [],
  i: ['h', 'k'],
  j: ['i'],
  k: []
}

type Graph = Record<string,string[]>

const hastPath = (graph: Graph, source: string, destination: string): boolean => {
  if(!(source in graph && destination in graph)) return false
  const queue = [source]
  while(queue.length > 0){
    const current = queue.shift()
    console.log('Current:', current);
    if(!!current){
      if(current === destination) return true
      for(let neighbor of graph[current] ?? []){
        queue.push(neighbor)
      }
    }
  }
  return false
}

const recursiveHasPath = (graph: Graph, source: string, destination: string): boolean => {
  if(!(source in graph && destination in graph)) return false
  if(source === destination) return true
  console.log('Source:', source);
  for(let neighbor of graph[source] ?? []){
     if(recursiveHasPath(graph, neighbor, destination)) return true
  }
  return false
}

// console.log(hastPath(directedGraph, 'f', 'g'))
console.log(recursiveHasPath(directedGraph, 'f', 'k'))