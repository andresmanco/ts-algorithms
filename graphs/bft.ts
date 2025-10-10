// BFT = Breadth First Traversal
// BFS = Breadth First Search
// BFT = BFS => works as a Queue --> [1,2,3] --> shift()

const graphSource: Graph = {
    a: ['b', 'c'],
    b: ['d'],
    c: ['e'],
    d: ['f'],
    e: [],
    f: []
};

type Graph = Record<string,string[]>

const bft = (graph: Graph, source: string) => {
  const queue = [source]
  while(queue.length > 0){
    const current = queue.shift() // current -> a -> b -> c -> -> d -> e
    console.log('Current node of graph:', current);
    if (current !== undefined) {
      for(let neighbor of graph[current] ?? []){
        queue.push(neighbor) // Queue -> [b, c] -> [c, d] -> [d, e] -> [e, f] -> 
      }
    }
  }
}

const recursiveBFT = (graph: Graph, source: string) => {
  console.log('Current node of recursive dft:', source)
  for (let neighbor of graph[source] ?? []) {
    recursiveBFT(graph, neighbor)
    
  }
}

bft(graphSource, 'a')
recursiveBFT(graphSource, 'f')