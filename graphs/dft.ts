// DFT = Depth First Traversal
// DFS = Depth First Search
// DFT = DFS => works as a Stack --> [1,2,3] --> pop()

type Graph = Record<string,string[]>

const graphSource: Graph = {
    a: ['c', 'b'],
    b: ['d'],
    c: ['e'],
    d: ['f'],
    e: [],
    f: []
};

const dft = (graph: Graph, source: string) => {
    const stack = [source]; // ['a']
    while (stack.length > 0) {
        // delete last element and returns it []
        const current = stack.pop(); // current -> a -> c -> e -> b -> d -> f 
        if (current !== undefined) {
          console.log('Current node of graph:', current);
          for (let neighbor of graph[current] ?? []) {
              stack.push(neighbor); // stack ->['b', 'c'] -> [b, e] -> [b] -> [d] -> [f]
          }
        }
    }
};

const recursiveDFT = (graph: Graph, source: string) => {
  console.log('Current node of recursive dft:', source)
  for (const neighbor of graph[source] ?? []) {
    recursiveDFT(graph, neighbor)
  }
}

dft(graphSource, 'a')
recursiveDFT(graphSource, 'a')