// Linear data structures, similar to vectors
// Elements (nodes) are not stored contiguously in memory
// Instead, each node contains data and a pointer (or link) to the next node in the sequence
// Good for insertion and deletion
// Bad for accesing elements by index

type ListValidValueTypes = string | number | null

class ListNode {
  val?: ListValidValueTypes
  next?: ListNode | null;

  constructor(val: ListValidValueTypes){
    this.val = val
    this.next = null
  }
}

// Created Nodes
const a = new ListNode('A') // {val: 'A', next: null}
const b = new ListNode('B')
const c = new ListNode('C')

// Linked the nodes "Linked list"
a.next = b // a = {val: 'A', next: {val: "B", next: null}}
b.next = c // a = {val: 'A', next: {val: "B", next: {val: "C", next: null}}}

function traverseLinkedList(head: ListNode){
  let current: ListNode | null = head
  while(current !== null){
    console.log(current.val)
    current = current.next ?? null
  }
}

function recursiveTraverseLinkedList(head: ListNode | null){
  if(!head) return null
  console.log(head.val);
  recursiveTraverseLinkedList(head.next ?? null)
}

// traverseLinkedList(a)
recursiveTraverseLinkedList(a)


