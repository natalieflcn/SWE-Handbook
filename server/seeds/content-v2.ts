// The answers simplified for a first junior interview, for review. Compare with content-v1.ts.
// Cards are in study order.

interface SeedSubject {
  slug: string;
  name: string;
  description: string;
  sets: SeedSet[];
}

interface SeedSet {
  slug: string;
  name: string;
  description: string;
  cards: { question: string; answer: string }[];
}

export const SUBJECTS: SeedSubject[] = [
  {
    slug: "css",
    name: "CSS",
    description:
      "CSS for junior frontend interviews: the cascade and specificity, the box model, positioning and z-index, units, Flexbox, Grid, responsive design, custom properties, transitions and focus styles.",
    sets: [
      {
        slug: "cascade-selectors-box-model",
        name: "CSS Core: Cascade, Selectors and Box Model",
        description:
          "How CSS decides which style wins (cascade, specificity, inheritance), selectors, the box model, custom properties, hiding elements, transitions and basic accessibility habits.",
        cards: [
          {
            question:
              "What are the three ways to add CSS to an HTML page, and which do you prefer?",
            answer:
              "An external stylesheet, an internal style element, or an inline style attribute. I prefer an external file, linked with <link rel=\"stylesheet\" href=\"styles.css\">. It keeps styles out of the HTML, gets cached, and one change updates every page.",
          },
          {
            question:
              "Explain the CSS box model.",
            answer:
              "Every element is a box made of content, padding, border and margin, from the inside out. By default, width covers only the content, so padding and border make the box bigger. box-sizing: border-box includes them in the width, so most projects set it everywhere.",
          },
          {
            question:
              "What is the cascade, and how does the browser resolve competing rules?",
            answer:
              "The cascade is how the browser picks a winner when several rules set the same property. !important wins first, then the more specific selector, and if they tie, the rule written last wins. Inline styles beat normal selectors.",
          },
          {
            question:
              "What are the main types of CSS selectors?",
            answer:
              "Selectors choose which elements a rule applies to. The common ones are element (p), class (.card), id (#header), descendant (nav a), child (ul > li), attribute ([type=\"text\"]), pseudo-class (:hover) and pseudo-element (::before). I prefer classes because they are reusable.",
          },
          {
            question:
              "What is CSS specificity and how is it calculated?",
            answer:
              "Specificity decides which selector wins when two rules target the same element. Compare IDs first, then classes, attributes and pseudo-classes, then elements. So #nav a beats .menu .link, because one ID beats any number of classes.",
          },
          {
            question:
              "A style isn't applying. How do you find out why and fix it?",
            answer:
              "I open DevTools, select the element and read the Styles panel. It shows which rules match and which declarations are crossed out. Usually a more specific selector or a later rule is overriding mine, or there's a typo. I fix the selector instead of reaching for !important.",
          },
          {
            question:
              "What is BEM, and why would a team use it?",
            answer:
              "BEM (Block, Element, Modifier) is a class naming convention: block__element--modifier, like card, card__title and card--dark. Every selector is one class, so specificity stays low and names don't collide in a big stylesheet.",
          },
          {
            question:
              "What is inheritance in CSS, and which properties inherit?",
            answer:
              "Inheritance means a child takes some property values from its parent. Text properties inherit, like color, font-family and line-height. Box properties like margin, padding and border don't. That's why font-family on body styles the whole page, but a border on a parent doesn't appear on its children.",
          },
          {
            question:
              "What's the difference between a pseudo-class and a pseudo-element?",
            answer:
              "A pseudo-class selects an element in a certain state, with one colon, like :hover, :focus or :first-child. A pseudo-element selects a part of an element or adds generated content, with two colons, like ::before or ::after. Those two need the content property to show.",
          },
          {
            question:
              "What are CSS custom properties, and how are they different from Sass variables?",
            answer:
              "A custom property is a CSS variable: you declare --brand: #3366ff and read it with var(--brand). Sass variables are replaced at build time, but custom properties live in the browser, so they cascade and can change at runtime. That makes themes and dark mode easy.",
          },
          {
            question:
              "What's the difference between display: none, visibility: hidden and opacity: 0?",
            answer:
              "display: none removes the element from layout, so it takes no space. visibility: hidden hides it but keeps its space. opacity: 0 also keeps the space, and the element can still be clicked and focused, so it's good for fades but not for truly hiding something.",
          },
          {
            question:
              "What's the difference between a CSS transition and an animation?",
            answer:
              "A transition smoothly changes a property between two values when something triggers it, like :hover, for example transition: background-color 0.2s ease. An animation uses @keyframes for several steps and can run on its own or loop. Animate transform and opacity for smooth performance.",
          },
          {
            question:
              "How do you handle users who prefer less motion?",
            answer:
              "Use the prefers-reduced-motion media query, which reflects an operating system setting. Inside @media (prefers-reduced-motion: reduce) you turn off or tone down animations. It matters because big movements can cause dizziness or motion sickness.",
          },
          {
            question:
              "Why shouldn't you remove the focus outline, and what's :focus-visible?",
            answer:
              "The outline shows keyboard users where they are, so outline: none without a replacement makes the page hard to use without a mouse. :focus-visible styles focus only when it helps, mainly for keyboard users and not mouse clicks. So I style a clear ring with it.",
          },
        ],
      },
      {
        slug: "positioning-layout-responsive",
        name: "Positioning, Layout and Responsive Design",
        description:
          "Positioning and stacking, overflow, CSS units, Flexbox, Grid, centering, and building and debugging responsive layouts with media queries.",
        cards: [
          {
            question:
              "What's the difference between position relative, absolute, fixed and sticky?",
            answer:
              "relative offsets an element from its normal spot and keeps its space. absolute removes it from the flow and places it relative to its nearest positioned ancestor. fixed pins it to the viewport. sticky acts like relative until you scroll to a threshold, then sticks. A common pattern is an absolute badge inside a relative card.",
          },
          {
            question:
              "What is z-index, and why does z-index: 9999 sometimes not work?",
            answer:
              "z-index controls which overlapping element is on top, but it only works on positioned elements and flex or grid items. Elements are grouped into stacking contexts, created by things like transform or opacity below 1, and z-index only compares within one context. So 9999 can still lose to a parent in a higher context.",
          },
          {
            question:
              "How does the overflow property work, and how do you deal with unwanted horizontal scrolling?",
            answer:
              "overflow controls what happens when content is bigger than its box: visible spills out, hidden clips, and scroll or auto add scrollbars. For an unwanted horizontal scrollbar, don't just hide it. Find the element that is too wide, like a fixed width or an image without max-width: 100%, and fix that.",
          },
          {
            question:
              "What are the differences between px, em, rem, %, vw and vh?",
            answer:
              "px is fixed. rem is relative to the root font size, so it respects the user's browser settings and suits font sizes. em is relative to the parent's font size, so nested ems compound. % is relative to the parent. vw and vh are 1% of the viewport width and height.",
          },
          {
            question:
              "How does Flexbox work? Explain the main axis and the cross axis.",
            answer:
              "Flexbox is a one-dimensional layout system: you set display: flex on a container and its children line up along one axis. The main axis follows flex-direction (row by default) and the cross axis is perpendicular. justify-content aligns along the main axis and align-items along the cross axis.",
          },
          {
            question:
              "What does flex: 1 mean on a flex item?",
            answer:
              "It lets the item grow to share the free space. Three siblings with flex: 1 get equal widths, and one with flex: 1 next to fixed-width items fills the rest. A common gotcha is a flex item with long content that won't shrink, fixed with min-width: 0.",
          },
          {
            question:
              "What is CSS Grid, and how do you make a responsive card grid with it?",
            answer:
              "Grid is a two-dimensional layout system that controls rows and columns together. For a responsive card grid: display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 1rem. It fits as many columns as the width allows, with no media queries.",
          },
          {
            question:
              "What's the difference between Flexbox and Grid, and when do you pick each?",
            answer:
              "Flexbox is one-dimensional, a row or a column, and the content decides the sizes. Grid is two-dimensional, with rows and columns you define. I use Flexbox for navbars and aligning items in a component, and Grid for page layouts and card grids. They combine well.",
          },
          {
            question:
              "How do you center an element horizontally and vertically?",
            answer:
              "With Grid: .parent { display: grid; place-items: center; }. With Flexbox: display: flex; justify-content: center; align-items: center. The parent needs a height, like min-height: 100vh, for the vertical centering to show.",
          },
          {
            question:
              "How do you approach building a responsive layout?",
            answer:
              "I go mobile-first: base styles for small screens, then media queries where the content starts to look bad. I use flexible tools like Flexbox, Grid and max-width, plus images with max-width: 100%. The page also needs the viewport meta tag, or phones show a zoomed-out desktop layout.",
          },
          {
            question:
              "How do CSS media queries work, and what does mobile-first mean?",
            answer:
              "A media query applies styles only when a condition is true, usually viewport width, like @media (min-width: 768px) { ... }. Mobile-first means the base styles are for small screens and you add min-width queries for larger ones, so you override less.",
          },
          {
            question:
              "A user reports that the layout breaks on their phone. How do you approach fixing it?",
            answer:
              "I reproduce it in DevTools device mode at their screen size, and check the viewport meta tag exists. Then I look for horizontal overflow, usually from fixed widths, big images or long unbroken text, and fix it with flexible sizing or a media query. Then I retest at several sizes.",
          },
        ],
      },
    ],
  },
  {
    slug: "data-structures-and-algorithms",
    name: "Data Structures & Algorithms",
    description:
      "Data structures and algorithms for a junior JavaScript interview: Big O, linked lists, stacks and queues, hash tables, recursion, trees, heaps, graphs, sorting, searching and common problem patterns.",
    sets: [
      {
        slug: "big-o-notation",
        name: "Big O Notation",
        description:
          "How to measure and compare the cost of code: time and space complexity, the common growth rates, simplifying rules, and the cost of everyday array operations.",
        cards: [
          {
            question:
              "What is Big O notation, and why do engineers care about it?",
            answer:
              "Big O describes how an algorithm's running time or memory use grows as the input grows. It counts steps, not seconds, so you can compare solutions without caring about hardware. For example, O(n) grows in a straight line, while O(n²) grows much faster.",
          },
          {
            question:
              "What's the difference between time complexity and space complexity?",
            answer:
              "Time complexity is how the number of operations grows with the input size. Space complexity is how much extra memory the algorithm needs as the input grows. Space usually counts only the extra memory you allocate, not the input itself. Often you can trade one for the other: a lookup object makes a search faster but costs O(n) extra memory.",
          },
          {
            question:
              "Is Big O the same as worst case?",
            answer:
              "Not exactly. Big O is an upper bound on how fast the cost grows, while best, average and worst case describe which input you analyze. Linear search is O(1) in its best case (the item is first) and O(n) in its worst case. In interviews, \"Big O\" usually means the worst case unless you say otherwise.",
          },
          {
            question:
              "What does it mean to drop constants and non-dominant terms?",
            answer:
              "You keep only the term that grows fastest, because it dominates for large inputs. O(2n) becomes O(n), and O(n² + n) becomes O(n²). A loop that runs through an array twice is still O(n). Constants matter for real speed, but Big O is about how the cost scales, not the exact count.",
          },
          {
            question:
              "What does O(1), constant time, mean? Give examples.",
            answer:
              "The cost doesn't change as the input grows. Reading arr[5], pushing onto the end of an array, and looking up a key in an object or Map are O(1) on average. It doesn't mean fast in absolute terms, only that doubling the input doesn't add work. It's the best complexity you can have.",
          },
          {
            question:
              "What does O(n) mean, and what does the code usually look like?",
            answer:
              "The work grows in proportion to the input. A single loop over an array is the classic case: for (const x of arr) { ... } does n steps for n items. Searching an unsorted array by value, summing a list, and finding the max are all O(n), because you must look at every item at least once.",
          },
          {
            question:
              "What is O(n²)? Does it grow exponentially?",
            answer:
              "O(n²) is quadratic time, usually a loop inside a loop over the same input, like comparing every pair of items. It grows fast, but it isn't exponential. Exponential, like O(2^n), puts the input in the exponent and is far worse. With n = 1,000, O(n²) is a million steps.",
          },
          {
            question:
              "What is O(log n), and why is it so efficient?",
            answer:
              "O(log n) means each step cuts the remaining work down, usually in half, so doubling the input adds only one more step. Binary search on a sorted array is the standard example: 1,000 items take about 10 steps and a million take about 20. Whenever a loop halves its range, like while (n > 1) { n = Math.floor(n / 2) }, think log n.",
          },
          {
            question:
              "What is O(n log n), and where do you see it?",
            answer:
              "It is what you get when you do O(log n) work for each of n items, or split a problem in halves and do O(n) work at each level. Efficient general-purpose sorts such as merge sort, and average-case quicksort, run in O(n log n). It's slower than O(n) but much faster than O(n²), and it's the best a comparison-based sort can do.",
          },
          {
            question:
              "How do O(1), O(log n), O(n), O(n log n) and O(n²) compare for n = 100 and n = 1,000?",
            answer:
              "For n = 100: O(1) is 1 step, O(log n) about 7, O(n) 100, O(n log n) about 700, O(n²) 10,000. For n = 1,000: 1, about 10, 1,000, about 10,000, and 1,000,000. The order from best to worst is O(1), O(log n), O(n), O(n log n), O(n²). The gap widens fast, which is why the choice of algorithm matters more as data grows.",
          },
          {
            question:
              "If one loop runs over array a and another over array b, is the cost O(n)?",
            answer:
              "If the loops run one after the other, the cost is O(a + b), and if one is nested inside the other it's O(a * b). You can't collapse these to O(n) or O(n²) because a and b are different inputs that can vary independently. Only when both are the same size can you say O(n) or O(n²).",
          },
          {
            question:
              "How do you work out the Big O of a function?",
            answer:
              "Count how the work scales with the input. Sequential loops add, nested loops multiply, and a loop that halves its range is log n. Then drop constants and keep the biggest term. Watch for includes() or indexOf() inside a loop, which makes it O(n²).",
          },
          {
            question:
              "How do you work out the space complexity of a function?",
            answer:
              "Count the extra memory that grows with the input. A few variables are O(1). A new array or object that holds up to n items is O(n). Recursion also uses memory, because each pending call sits on the call stack, so a recursive function that goes n levels deep uses O(n) space even if it allocates nothing else.",
          },
          {
            question:
              "What's the time and space trade-off? Give an example.",
            answer:
              "You can often make code faster by using more memory. Checking whether any two numbers in an array add up to a target by comparing every pair is O(n²) time and O(1) space. Storing the numbers you've seen in a Set or Map makes it O(n) time but O(n) space. In interviews, state the trade-off out loud and say which one you picked and why.",
          },
          {
            question:
              "Why are push and pop O(1) on a JavaScript array, but shift and unshift O(n)?",
            answer:
              "push and pop touch only the end, so no other item moves. shift and unshift change the front, so every other item has to move by one position. splice in the middle is O(n) for the same reason. That's why an array is a poor queue at large sizes.",
          },
          {
            question:
              "What does amortized O(1) mean?",
            answer:
              "A single operation can occasionally be expensive, but the average cost over many operations is constant. Pushing onto a dynamic array is the usual example: most pushes are O(1), and only when the array is full does it grow and copy everything, which is O(n). That's rare, so the average cost per push is still O(1).",
          },
        ],
      },
      {
        slug: "linked-lists",
        name: "Linked Lists",
        description:
          "Arrays versus linked lists, how singly and doubly linked lists work in JavaScript, their operation costs, and classic interview tasks such as reversing a list and detecting a cycle.",
        cards: [
          {
            question:
              "What's the difference between an array and a linked list, and when would you choose each?",
            answer:
              "An array keeps items in one block with indices, so reading by index is O(1), but inserting near the front or middle is O(n) because items shift. A linked list is nodes pointing to the next one, so finding an item is O(n), but inserting or removing at the head is O(1). Default to arrays.",
          },
          {
            question:
              "What does a singly linked list node look like, and how do you build the list in JavaScript?",
            answer:
              "A node holds a value and a next pointer, which is null on the last node: class Node { constructor(value) { this.value = value; this.next = null; } }. The list keeps a head, usually a tail, and a length. An empty list has head and tail set to null.",
          },
          {
            question:
              "What is a pointer (reference) in a linked list, and what happens if you lose the head?",
            answer:
              "A pointer is a reference to another object in memory. Nodes link to each other through these references, and you reach the list only through head (and tail). If you overwrite head without saving the rest, nothing references the nodes anymore and the garbage collector frees them, so the data is gone. Save a reference before you overwrite a pointer.",
          },
          {
            question:
              "What are the time complexities of the main operations on a singly linked list?",
            answer:
              "Adding or removing at the head is O(1). Adding at the tail is O(1) if you keep a tail pointer. Removing the tail is O(n), because you must walk from the head to find the second-to-last node. Reading, searching, inserting or removing by index or value is O(n), since you have to traverse.",
          },
          {
            question:
              "How do you add a node to the end of a singly linked list?",
            answer:
              "Create the node. If the list is empty, point both head and tail at it. Otherwise set tail.next to the new node, then move tail to it, and increase length. With a tail pointer this is O(1). Without one, you walk from the head to the last node, which is O(n). The empty-list case is the one people forget.",
          },
          {
            question:
              "How do you add or remove a node at the front of a singly linked list?",
            answer:
              "To add, set newNode.next = head, then head = newNode, and if the list was empty also set tail. To remove, save the current head, set head = head.next, clear the old node's next, and set tail to null if the list became empty. Both are O(1), which is why a linked list works well as a stack.",
          },
          {
            question:
              "Why is removing the last node of a singly linked list O(n)?",
            answer:
              "Each node only points forward, so from the tail you can't reach the node before it. To remove the tail you must start at the head and walk until current.next is the tail, set that node's next to null, and move tail back to it. That walk is O(n). A doubly linked list removes this problem.",
          },
          {
            question:
              "How do you get, insert or remove a node at a given index?",
            answer:
              "Walk from the head index steps to reach the node. For get, return it. To insert at index i, get the node at i - 1, set newNode.next = prev.next, then prev.next = newNode. To remove, set prev.next = prev.next.next. All three are O(n) because of the walk. Handle index 0 and index equal to length as special cases: they're just unshift and push.",
          },
          {
            question:
              "How would you reverse a singly linked list?",
            answer:
              "Walk the list and flip each next pointer. let prev = null, current = head; while (current) { const next = current.next; current.next = prev; prev = current; current = next; } then head = prev. It's O(n) time and O(1) space. Save next first, or you lose the rest of the list.",
          },
          {
            question:
              "How would you detect a cycle in a linked list?",
            answer:
              "Use two pointers, a slow one that moves one step and a fast one that moves two. If there's a cycle, the fast pointer eventually catches the slow one, so they meet. If fast reaches null, there's no cycle. It's O(n) time and O(1) space. The simpler alternative is a Set of visited nodes, which is also O(n) time but uses O(n) space.",
          },
          {
            question:
              "How is a doubly linked list different from a singly linked list?",
            answer:
              "Each node has both a next and a prev pointer, so you can move in both directions. That costs extra memory per node and means you must update two pointers on every insert or remove. In return, removing the tail becomes O(1), and you can start a search from whichever end is closer to the index.",
          },
          {
            question:
              "Why is pop O(1) on a doubly linked list?",
            answer:
              "The tail's prev pointer gives you the new tail directly, with no walk. Save the old tail, set tail = tail.prev, set tail.next = null, and clear the old tail's prev. If the list had one node, set head and tail to null.",
          },
          {
            question:
              "What changes when you push or unshift on a doubly linked list?",
            answer:
              "You set both directions. For push: newNode.prev = tail, tail.next = newNode, then tail = newNode. For unshift: newNode.next = head, head.prev = newNode, then head = newNode. In an empty list, head and tail both become the new node and both its pointers stay null. If you update only one direction, traversal in the other direction breaks.",
          },
          {
            question:
              "How do you remove a node from the middle of a doubly linked list?",
            answer:
              "Find the node, then connect its neighbors to each other: node.prev.next = node.next and node.next.prev = node.prev. Then clear the node's own pointers. If the node is the head or tail, update head or tail instead, because one neighbor is null. Finding the node is O(n), but if you already hold a reference to it, the removal is O(1).",
          },
        ],
      },
      {
        slug: "stacks-and-queues",
        name: "Stacks and Queues",
        description:
          "LIFO and FIFO structures, how to build them with arrays and linked lists in JavaScript, the array queue performance trap, and classic stack and queue interview problems.",
        cards: [
          {
            question:
              "What's the difference between a stack and a queue? Give a real use for each.",
            answer:
              "A stack is last in, first out (LIFO), like a stack of plates. A queue is first in, first out (FIFO), like a line of people. Stacks power undo and the call stack. Queues power task scheduling and breadth-first search.",
          },
          {
            question:
              "What are the standard stack and queue operations and their costs?",
            answer:
              "A stack has push (add to top), pop (remove from top) and peek (read the top). A queue has enqueue (add to back), dequeue (remove from front) and peek or front. Done right, all of these are O(1). Searching for an item in either is O(n), because neither is built for lookup.",
          },
          {
            question:
              "How do you implement a stack in JavaScript?",
            answer:
              "Use an array. push adds to the end and pop removes from the end, and both are O(1). The end of the array is the top: const stack = []; stack.push(1); stack.push(2); stack.pop() returns 2, and stack[stack.length - 1] is peek. Don't use unshift and shift for a stack, because they work at the front and cost O(n).",
          },
          {
            question:
              "How would you build a stack with a linked list, and which end should be the top?",
            answer:
              "Make the head of the list the top. Push is adding at the head and pop is removing the head, and both are O(1). If you used the tail as the top, pop would be O(n) on a singly linked list because you'd have to walk to find the new tail.",
          },
          {
            question:
              "Why is an array a poor queue, and what's the fix?",
            answer:
              "Enqueue with push is O(1), but dequeue with shift removes the front item and re-indexes everything, so it is O(n). Using unshift for enqueue just moves the problem to the other end. Better options are a linked list queue or an array with a moving head index, which make both operations O(1).",
          },
          {
            question:
              "How do you build a queue with O(1) enqueue and dequeue?",
            answer:
              "Use a linked list with both a first and a last pointer. Enqueue adds a node after last. Dequeue removes the node at first. Both are O(1), since you touch only the ends and no one walks the list. Note the direction: add at the tail and remove at the head. If you did the reverse, removing the tail of a singly linked list would be O(n).",
          },
          {
            question:
              "What data structure would you use for undo and redo?",
            answer:
              "A stack. Each action is pushed onto an undo stack. Undo pops the latest action, reverses it, and pushes it onto a redo stack. Redo does the opposite, and any new action clears the redo stack. The most recent action is always the one you want to reverse first, which is exactly LIFO order.",
          },
          {
            question:
              "How would you check that brackets in a string are balanced, like \"({[]})\"?",
            answer:
              "Use a stack. Walk the string: push each opening bracket, and for each closing bracket pop the top and check that it matches. If the stack is empty on a closing bracket or the pair doesn't match, return false. At the end, the string is balanced only if the stack is empty. It runs in O(n) time and O(n) space. It's a very common first-job question.",
          },
          {
            question:
              "How would you implement a queue using two stacks?",
            answer:
              "Keep an input stack and an output stack. Enqueue pushes onto input. For dequeue, if output is empty, pop everything from input and push it onto output, which reverses the order, then pop from output. Each item moves at most twice, so dequeue is amortized O(1). It tests whether you understand that reversing a stack twice restores the original order.",
          },
          {
            question:
              "Can you replace recursion with a stack?",
            answer:
              "Yes. Recursion uses the call stack to remember where to continue, so you can do the same with your own array. Push the starting state, then loop: pop an item, process it, and push the work that comes next. It avoids stack overflow on very deep inputs, but the code is usually harder to read.",
          },
          {
            question:
              "How would you design a stack that returns its minimum value in O(1)?",
            answer:
              "Keep a second stack of minimums alongside the main one. On push, also push min(value, current minimum) onto the min stack. On pop, pop both. The top of the min stack is always the minimum of everything currently in the main stack. It uses O(n) extra space, and push, pop and getMin all stay O(1). Recomputing the minimum by scanning would cost O(n).",
          },
          {
            question:
              "What is a deque, and does JavaScript have one?",
            answer:
              "A deque (double-ended queue) allows adding and removing at both ends in O(1), so it works as both a stack and a queue. JavaScript has no built-in one. A plain array makes the front operations O(n). A doubly linked list gives O(1) at both ends, and that's the usual way to build one in an interview.",
          },
        ],
      },
      {
        slug: "hash-tables",
        name: "Hash Tables",
        description:
          "How hash tables work under the hood: hash functions, collisions, separate chaining versus open addressing, load factor and resizing, and when a hash table is the right tool.",
        cards: [
          {
            question:
              "What makes a good hash function, and how does one turn a key into an index?",
            answer:
              "A hash function turns a key into a number, and you take it modulo the table size to get an index. It must give the same result for the same key, be fast, and spread keys evenly. It's one-way, so you can't get the key back from the index.",
          },
          {
            question:
              "Why is a hash table lookup O(1) on average but O(n) in the worst case?",
            answer:
              "Hashing the key and jumping to its slot is constant time, and with evenly spread keys each slot holds only a few items. In the worst case every key lands in the same slot and you search all n items. A good hash function makes that unlikely, so you quote O(1) on average.",
          },
          {
            question:
              "What is a collision, and why can't you avoid them?",
            answer:
              "A collision is when two different keys hash to the same index. They're unavoidable because there are far more possible keys than slots. A better hash function reduces them but can't eliminate them, so every hash table needs a collision strategy. The two common ones are separate chaining and open addressing.",
          },
          {
            question:
              "How does separate chaining work?",
            answer:
              "Each slot holds a small list of the key-value pairs that hash to that index. To get a key, hash it, then scan that slot's list for a match. Setting and deleting work the same way. It's simple and keeps working even when the table is quite full.",
          },
          {
            question:
              "How does open addressing with linear probing work?",
            answer:
              "Every pair is stored directly in the table array. If the target slot is taken, you check the next slot, then the next, until you find an empty one. Lookup follows the same path. Its weakness is clustering, where runs of full slots grow and slow things down.",
          },
          {
            question:
              "What are the trade-offs between separate chaining and open addressing?",
            answer:
              "Chaining handles a full table well and deletes easily, but uses extra memory for the lists. Open addressing keeps everything in one array, which is compact, but it slows down sharply when the table fills up. Textbooks often use chaining because it's easier to explain.",
          },
          {
            question:
              "What is the load factor, and why do hash tables resize?",
            answer:
              "Load factor is the number of stored items divided by the number of slots. As it rises, collisions grow and lookups slow down. Past a threshold (often around 0.7), the table allocates a bigger array and rehashes every key into it. That's O(n) occasionally, but operations stay O(1) amortized.",
          },
          {
            question:
              "Why do hash tables often use a prime number for the table size or multiplier?",
            answer:
              "Keys often follow patterns, like all being multiples of the same number, and a table size that shares factors with that pattern sends many keys to the same few slots. A prime size or multiplier breaks those patterns and spreads keys more evenly. It's a classic textbook technique, so say it reduces clustering, not that it's required.",
          },
          {
            question:
              "How would you get all the keys of a hash table, and in what order do they come out?",
            answer:
              "Loop over every slot, and for each slot loop over its pairs, collecting the keys. The order depends on the hash values, so it looks random and isn't sorted. JavaScript's Map keeps insertion order, but a hash table you write yourself doesn't unless you add that.",
          },
          {
            question:
              "How would you check whether two arrays share a common value?",
            answer:
              "Nested loops compare every pair, which is O(a * b). Better: put the first array's values in a Set or object, then loop through the second array and check membership, which is O(a + b) time and O(a) space. This works because lookups in a hash table are O(1) on average. It's the classic example of trading memory for speed with a hash table.",
          },
          {
            question:
              "When would you use a hash table, and when would you pick something else?",
            answer:
              "Use a hash table when you need fast lookup, insert and delete by key and don't care about order: counting, caching, spotting duplicates. Pick a balanced BST or sorted array when you need sorted order or range queries.",
          },
          {
            question:
              "Is hashing in a hash table the same as hashing a password?",
            answer:
              "No, they share the idea of a one-way function but have different goals. A hash table's function must be very fast and spread keys evenly, and it needn't resist attackers. A password hash, like bcrypt or Argon2, is deliberately slow and salted so attackers can't guess or reverse it cheaply. Never use a hash-table-style function to store passwords.",
          },
        ],
      },
      {
        slug: "recursion",
        name: "Recursion",
        description:
          "Base case and recursive case, how recursion unfolds on the call stack, common mistakes, the cost of recursive solutions, and when to choose recursion or a loop.",
        cards: [
          {
            question:
              "What is recursion, and what two parts must every recursive function have?",
            answer:
              "Recursion is a function that solves a problem by calling itself on a smaller version of the same problem. It needs a base case, the simplest input that returns directly, and a recursive case that moves closer to the base case. Without a reachable base case you get a stack overflow.",
          },
          {
            question:
              "Can you walk through a recursive factorial?",
            answer:
              "function factorial(n) { if (n <= 1) return 1; return n * factorial(n - 1); }. The base case is n <= 1. For 4, the calls go factorial(4) = 4 * factorial(3), then 3 * factorial(2), then 2 * factorial(1), which returns 1. Then the results come back up: 2, 6, 24. Each call waits for the one below it, so the multiplication happens on the way back.",
          },
          {
            question:
              "What does the call stack look like during recursion?",
            answer:
              "Each call gets its own frame on the call stack with its own parameters and variables. Calls pile up as the function goes deeper, until the base case returns. Then frames are popped one at a time, each using the returned value to finish its own work. For factorial(4) the stack grows to four frames, so the space cost is O(n).",
          },
          {
            question:
              "What happens if a recursive function has no base case, or never reaches it?",
            answer:
              "It keeps calling itself until the engine runs out of stack space, and JavaScript throws RangeError: Maximum call stack size exceeded. Common causes are a missing base case, or a recursive call that doesn't get closer to it, like passing the same argument again.",
          },
          {
            question:
              "What's a common bug with return statements in recursion?",
            answer:
              "Forgetting to return the recursive call. In return n * factorial(n - 1) the return makes the result flow back up. If you write factorial(n - 1) without return, or call it and drop the result, the function returns undefined and the answer is lost. Also make sure every path, including the base case, returns a value.",
          },
          {
            question:
              "How would you write a recursive function that searches nested data, like boxes inside boxes?",
            answer:
              "Check each item: if it's the target, return it; if it's a container, call the function on its contents. function find(box) { for (const item of box.items) { if (item === 'target') return item; if (Array.isArray(item)) { const found = find(item); if (found) return found; } } return null; } Walking the DOM or folders works the same way.",
          },
          {
            question:
              "How do you approach writing a recursive function?",
            answer:
              "First, decide what the simplest input is and what it returns: that's the base case. Next, assume the function already works for a smaller input. Then work out how to use that result to solve the current one, and make sure each call moves toward the base case. Writing the base case first, and tracing a tiny input by hand, avoids most mistakes.",
          },
          {
            question:
              "Recursion or iteration: how do you choose?",
            answer:
              "Use recursion when the problem is nested or self-similar, such as trees, folders, and merge sort. Use a loop for a simple repeat, because loops use O(1) space, are usually faster, and can't overflow the stack.",
          },
          {
            question:
              "What are the time and space complexity of a recursive function?",
            answer:
              "Count the calls and the work per call. Space is the maximum depth of the call stack. Factorial makes n calls, so it's O(n) time and O(n) space. Recursive binary search halves the input each call, so O(log n). Naive Fibonacci makes two calls per level, so O(2^n) time.",
          },
          {
            question:
              "Why is naive recursive Fibonacci slow, and how do you fix it?",
            answer:
              "fib(n) = fib(n - 1) + fib(n - 2) recalculates the same values over and over, which is about O(2^n). Fix it with memoization: store each result in an object or Map and reuse it. Then each value is computed once, so O(n) time and O(n) space.",
          },
          {
            question:
              "How would you sum an array, or reverse a string, recursively?",
            answer:
              "Sum: if the array is empty return 0, otherwise return arr[0] + sum(arr.slice(1)). Reverse: if the string is empty return '', otherwise return reverse(str.slice(1)) + str[0]. Each call shrinks the input by one. slice copies, so these are O(n²), and a loop is better in real code.",
          },
          {
            question:
              "Where do you see recursion in everyday code?",
            answer:
              "Anywhere the data nests inside itself: walking the DOM tree, traversing a folder structure, flattening nested arrays, deep copying or comparing nested objects, and rendering a comment thread whose replies have replies. It's also the basis of tree traversals and divide and conquer sorts like merge sort and quicksort.",
          },
        ],
      },
      {
        slug: "trees-and-binary-search-trees",
        name: "Trees and Binary Search Trees",
        description:
          "Tree vocabulary, binary tree shapes, how a binary search tree stores and finds data, insert, search and delete in JavaScript, and why balance decides performance.",
        cards: [
          {
            question:
              "What is a tree, and what are the common terms for its parts?",
            answer:
              "A tree is a set of nodes connected by edges, with one top node called the root and no cycles. A node below another is its child, and the one above is its parent. A node with no children is a leaf. Height is the number of edges on the longest path from the root to a leaf.",
          },
          {
            question:
              "What's the difference between a tree and a graph?",
            answer:
              "A tree is a special kind of graph: connected, with no cycles, one root, and exactly one path between any two nodes. A general graph can have cycles, disconnected parts, and directed or weighted edges. The DOM and folder structures are trees. Maps, social networks and web links are graphs.",
          },
          {
            question:
              "What's the difference between a binary tree and a binary search tree?",
            answer:
              "A binary tree has at most two children per node, called left and right, with no rule about values. A binary search tree (BST) adds an ordering rule: everything in a node's left subtree is smaller and everything in its right subtree is larger. That lets you search by choosing left or right and ignoring half the tree.",
          },
          {
            question:
              "What are full, perfect and complete binary trees?",
            answer:
              "A full binary tree has nodes with either two children or none. A perfect tree has every level completely filled. A complete tree fills every level except possibly the last, which fills from left to right. Heaps are complete trees.",
          },
          {
            question:
              "How would you represent a BST node and tree in JavaScript?",
            answer:
              "A node holds a value and left and right pointers, both null at first: class Node { constructor(value) { this.value = value; this.left = null; this.right = null; } }. The tree class holds a root pointer, which is null for an empty tree.",
          },
          {
            question:
              "How do you insert a value into a BST?",
            answer:
              "Start at the root and compare: go left if the value is smaller, right if it's larger. When you reach an empty spot, put the new node there. If the tree is empty, the new node becomes the root. It's O(log n) for a balanced tree.",
          },
          {
            question:
              "How do you search for a value in a BST?",
            answer:
              "Start at the root and compare. If it matches, return true. If the target is smaller, move to the left child; if larger, move to the right child. If you reach null, the value isn't in the tree. Each step discards a whole subtree, so searching a balanced tree takes O(log n), compared with O(n) for an unsorted array or a linked list.",
          },
          {
            question:
              "What is the time complexity of BST operations, and why can it be O(n)?",
            answer:
              "Search, insert and delete each take O(h), where h is the tree's height. In a balanced tree h is about log n, so they're O(log n). If you insert values in sorted order (1, 2, 3, 4...), every node goes to the right, and the tree turns into a linked list with height n, so the operations degrade to O(n). The shape of the tree decides the speed.",
          },
          {
            question:
              "How do you keep a BST balanced?",
            answer:
              "Use a self-balancing tree, such as an AVL or red-black tree. They rotate nodes after inserts and deletes to keep the height near log n, which guarantees O(log n) operations. You rarely code one in a first interview, but say why balance matters.",
          },
          {
            question:
              "How do BSTs handle duplicate values?",
            answer:
              "Most BSTs don't store duplicates: inserting an existing value does nothing, or returns the existing node. If you need duplicates, either store a count on the node and increment it, or follow a fixed rule, such as sending equal values to the right. Say which choice you make, because the delete and search logic must follow the same rule.",
          },
          {
            question:
              "How do you find the minimum and maximum value in a BST?",
            answer:
              "The minimum is the leftmost node: keep going left until there's no left child. The maximum is the rightmost node. Iteratively: while (node.left) node = node.left. Both take O(h) time, where h is the tree's height.",
          },
          {
            question:
              "How do you delete a node from a BST?",
            answer:
              "First find the node, then handle three cases. A leaf is simply removed. A node with one child is replaced by that child. A node with two children is replaced by its in-order successor, the minimum value of its right subtree: copy that value into the node, then delete the minimum from the right subtree. That keeps the BST rule.",
          },
          {
            question:
              "Should you write BST insert and search recursively or iteratively?",
            answer:
              "Both are correct. Recursion is shorter and much clearer for delete and other tree problems. Iteration uses O(1) extra space, while recursion uses O(h) for the call stack, which is O(n) in a degenerate tree. Mention both and say which you'd pick.",
          },
          {
            question:
              "How many nodes can a binary tree of height h hold, and what's the height of a balanced tree with n nodes?",
            answer:
              "A perfect binary tree with h levels holds 2^h - 1 nodes, so a balanced tree with n nodes has a height of about log2(n). That is where O(log n) comes from: a balanced tree with a million nodes is only about 20 levels deep. In the worst case, a degenerate tree with n nodes has height n.",
          },
        ],
      },
      {
        slug: "tree-traversal-and-problems",
        name: "Tree Traversal and Tree Problems",
        description:
          "Depth-first and breadth-first traversal of trees, the three DFS orders, and the classic tree interview problems: max depth, invert a tree, and validate a BST.",
        cards: [
          {
            question:
              "How do you traverse a tree with DFS and BFS, for example the DOM or nested folders?",
            answer:
              "Depth-first search goes as deep as possible down one branch before backtracking, usually with recursion: function dfs(node, visit) { visit(node); for (const child of node.children) dfs(child, visit); }. Breadth-first search visits every node at one depth before going deeper, using a queue.",
          },
          {
            question:
              "When would you pick BFS, and when DFS?",
            answer:
              "Pick BFS for levels or the shortest path in edges, such as the closest match. Pick DFS to explore every path or check whole subtrees, and it's easier to write recursively. Both are O(n) time.",
          },
          {
            question:
              "How do you implement breadth-first traversal of a binary tree?",
            answer:
              "Use a queue and a results array. Start with the root in the queue. While the queue isn't empty, take the first node, push its value to the results, and add its left and right children if they exist. It's O(n) time, and the queue can reach O(n) space on a wide tree.",
          },
          {
            question:
              "What are preorder, inorder and postorder traversal?",
            answer:
              "They're the three depth-first orders, based on when you visit the node. Preorder is node, left, right. Inorder is left, node, right. Postorder is left, right, node. Inorder reads a BST in sorted order.",
          },
          {
            question:
              "How would you write the three DFS traversals recursively?",
            answer:
              "They differ only in where the visit happens. function walk(node, out) { if (!node) return; /* preorder: out.push(node.value) */ walk(node.left, out); /* inorder: out.push(node.value) */ walk(node.right, out); /* postorder: out.push(node.value) */ } You use one of the three push lines. It's O(n) time.",
          },
          {
            question:
              "Why does an inorder traversal of a BST give sorted values?",
            answer:
              "Inorder visits the left subtree, then the node, then the right subtree. In a BST, everything on the left is smaller and everything on the right is larger, and the same holds in every subtree. So the values come out from smallest to largest. This is the basis for validating a BST and for getting sorted data out of one in O(n).",
          },
          {
            question:
              "How would you do depth-first traversal without recursion?",
            answer:
              "Use your own stack in place of the call stack. Push the root. While the stack isn't empty, pop a node, visit it, then push its right child and then its left child, so the left is processed first. That gives preorder. It's the same as BFS with a stack instead of a queue. It's useful for very deep trees where recursion could overflow.",
          },
          {
            question:
              "What are the time and space complexity of tree traversals?",
            answer:
              "Every traversal visits each node once, so time is O(n). DFS uses stack space for the height, O(h): that's O(log n) for a balanced tree and O(n) for a skewed one. BFS holds a whole level in its queue, so it needs O(w) space where w is the widest level, up to about n/2.",
          },
          {
            question:
              "How do you find the maximum depth of a binary tree?",
            answer:
              "Use recursion. An empty tree has depth 0. Otherwise the depth is 1 plus the larger of the left and right depths: function maxDepth(node) { if (!node) return 0; return 1 + Math.max(maxDepth(node.left), maxDepth(node.right)); } It visits each node once, so it's O(n) time and O(h) space. You can also do it with BFS by counting levels.",
          },
          {
            question:
              "How do you invert (mirror) a binary tree?",
            answer:
              "Swap the left and right children of every node: function invert(node) { if (!node) return null; const left = invert(node.left); const right = invert(node.right); node.left = right; node.right = left; return node; } It visits every node once, so O(n) time and O(h) space.",
          },
          {
            question:
              "How do you validate that a binary tree is a BST?",
            answer:
              "Checking only each node against its children is wrong, because a deeper node can break the rule against an ancestor. Pass down a valid range instead: function valid(node, min = -Infinity, max = Infinity) { if (!node) return true; if (node.value <= min || node.value >= max) return false; return valid(node.left, min, node.value) && valid(node.right, node.value, max); } It's O(n).",
          },
          {
            question:
              "How would you return the values of a binary tree level by level?",
            answer:
              "Use BFS, and at the start of each round record the queue's current length. Process exactly that many nodes, collecting their values into one array for the level and adding their children to the queue, then push the level array into the result. The result looks like [[1], [2, 3], [4, 5]]. It's O(n) time. It's a common follow-up to plain BFS.",
          },
          {
            question:
              "How would you check whether a value exists in a binary tree that is not a BST?",
            answer:
              "Without the ordering rule you can't skip a side, so search the whole tree: function has(node, target) { if (!node) return false; return node.value === target || has(node.left, target) || has(node.right, target); } It's O(n). In a BST you'd go one way and get O(h).",
          },
        ],
      },
      {
        slug: "heaps-and-priority-queues",
        name: "Heaps and Priority Queues",
        description:
          "The heap data structure at a conceptual level: min and max heaps, array storage, insert and remove, priority queues, and top-K problems.",
        cards: [
          {
            question:
              "What is a heap, and how is it different from the heap in memory?",
            answer:
              "A heap is a complete binary tree with one ordering rule. In a max heap, every parent is greater than or equal to its children, so the largest value is at the root. In a min heap, the smallest is at the root. It's unrelated to heap memory, which is the area where objects are allocated.",
          },
          {
            question:
              "What's the difference between a heap and a binary search tree?",
            answer:
              "A BST orders everything: left is smaller and right is larger, so you can search and read in sorted order. A heap only orders a parent against its children. That makes searching O(n), but getting the min or max is O(1).",
          },
          {
            question:
              "Why are heaps stored in arrays, and how do you find a node's children and parent?",
            answer:
              "Because a heap is a complete tree with no gaps, its levels can be written left to right into an array with no wasted space and no pointers. With a 0-based array, the node at index i has children at 2i + 1 and 2i + 2, and its parent is at Math.floor((i - 1) / 2).",
          },
          {
            question:
              "How does inserting into a heap work?",
            answer:
              "Add the new value at the end of the array, which is the next free spot in the bottom row, so the tree stays complete. Then bubble it up: while it has a parent and it's greater than the parent (in a max heap), swap them. It stops at the root or when the parent is larger. The path is at most the tree's height, so insert is O(log n).",
          },
          {
            question:
              "How does removing the top of a heap work?",
            answer:
              "Save the root to return it. Move the last item in the array to the root. Then sink it down: swap it with its larger child (in a max heap) until it's larger than both children or has none. That's O(log n).",
          },
          {
            question:
              "What are the time complexities of heap operations?",
            answer:
              "Peeking at the min or max is O(1), because it's the root. Insert and remove-top are O(log n), because they follow one path of the tree's height. Searching for an arbitrary value is O(n).",
          },
          {
            question:
              "What is a priority queue, and why is a heap the usual way to build one?",
            answer:
              "A priority queue is a queue where the next item out is the one with the highest priority, not the oldest. Task schedulers and Dijkstra's shortest-path algorithm use them. A heap gives O(1) peek and O(log n) insert and remove. An unsorted array makes finding the top O(n). A sorted array makes inserting O(n). A heap balances both.",
          },
          {
            question:
              "How would you find the K largest items in a list?",
            answer:
              "Use a min heap of size k. Add each item, and when the heap has more than k items, remove the smallest. At the end the heap holds the k largest. Each step costs O(log k), so the total is O(n log k), better than sorting everything at O(n log n) when k is small. Simply sorting and taking the first k is a fine first answer for a screen.",
          },
          {
            question:
              "Does JavaScript have a built-in heap or priority queue?",
            answer:
              "No. You write one with an array, or sort when the data is small. In an interview, expect to implement a simple one: an array with swap, bubble up and sink down helpers. Many interviewers accept saying \"assume I have a min heap with push and pop\" for the main algorithm, then fill in the heap if asked.",
          },
          {
            question:
              "Where is the smallest value in a max heap?",
            answer:
              "It's somewhere among the leaves, but you can't tell which one without checking them all, so finding it is O(n). A heap only guarantees the order between a parent and its children, not between branches. This is why a heap is a poor choice if you need both the min and the max. For that you'd use a BST, or two heaps.",
          },
        ],
      },
      {
        slug: "graphs",
        name: "Graphs",
        description:
          "Graph vocabulary, adjacency lists and matrices with their costs, and simple BFS and DFS traversal with a visited set, at a level suited to a first-job interview.",
        cards: [
          {
            question:
              "What is a graph, and what are its basic terms?",
            answer:
              "A graph is a set of vertices (nodes) connected by edges. Edges can be undirected (two-way, like friends) or directed (one-way, like following someone), and can carry weights such as distance. Maps, social networks and web links are graphs.",
          },
          {
            question:
              "How do trees, linked lists and BSTs relate to graphs?",
            answer:
              "A graph is the general idea, and the others are restricted versions of it. A tree is a connected graph with no cycles. A BST is a tree where each node has at most two children and a value ordering. A singly linked list is a directed graph that is a single path.",
          },
          {
            question:
              "What are a cycle, a DAG and a connected graph?",
            answer:
              "A cycle is a path that leads back to where it started. A DAG is a directed acyclic graph, like course prerequisites. A graph is connected if every vertex can reach every other. Cycles matter because a traversal can loop forever on them.",
          },
          {
            question:
              "What are the two main ways to represent a graph?",
            answer:
              "An adjacency list maps each vertex to the list of vertices it connects to, such as { A: ['B', 'C'], B: ['A'], C: ['A'] }, using an object or Map. An adjacency matrix is a 2D array where matrix[i][j] is 1 (or the edge weight) if there's an edge from i to j, otherwise 0. An undirected graph gives a symmetric matrix. A directed graph usually doesn't.",
          },
          {
            question:
              "When would you use an adjacency list instead of a matrix?",
            answer:
              "Use a list for sparse graphs, with far fewer edges than possible, which is most real graphs. It takes O(V + E) space. A matrix takes O(V²) space but checks for an edge in O(1) and suits dense graphs. Default to a list in interviews.",
          },
          {
            question:
              "What does each operation cost in an adjacency list versus an adjacency matrix?",
            answer:
              "Adding an edge is O(1) in both. Checking whether an edge exists is O(degree) in a list but O(1) in a matrix. Removing an edge is the same: O(degree) in a list, O(1) in a matrix. Adding a vertex is O(1) in a list and removing one takes O(V + E), while in a matrix both mean rebuilding it, O(V²).",
          },
          {
            question:
              "How would you build an undirected graph with an adjacency list in JavaScript?",
            answer:
              "Use a Map from each vertex to a Set of its neighbors. addEdge(a, b) adds both vertices if missing, then adds b to a's set and a to b's set. removeEdge deletes each from the other's set. A Set gives O(1) edge checks and no duplicate edges.",
          },
          {
            question:
              "How do you do a breadth-first search on a graph?",
            answer:
              "Use a queue and a visited set. Add the start vertex to both. While the queue isn't empty, take the first vertex and enqueue each unvisited neighbor, marking it visited. It's O(V + E). It reaches each vertex by the fewest edges, so it finds shortest paths in unweighted graphs.",
          },
          {
            question:
              "How do you do a depth-first search on a graph?",
            answer:
              "Mark the current vertex as visited, process it, then recursively visit every neighbor that isn't visited yet: function dfs(v, graph, seen = new Set()) { seen.add(v); for (const n of graph.get(v)) { if (!seen.has(n)) dfs(n, graph, seen); } return seen; } It's O(V + E). DFS suits finding connected components, detecting cycles, and exploring all paths.",
          },
          {
            question:
              "Why does a graph traversal need a visited set when a tree traversal doesn't?",
            answer:
              "A tree has no cycles and exactly one path to each node, so a traversal can never reach the same node twice. A graph can have cycles or several paths to a vertex, so without a visited set the search revisits vertices and can loop forever. Marking vertices as visited when you first reach them keeps the traversal at O(V + E).",
          },
          {
            question:
              "How do you find the shortest path between two vertices?",
            answer:
              "In an unweighted graph, use BFS from the start and stop at the target, recording each vertex's parent to rebuild the path. In a weighted graph, BFS doesn't work, so use Dijkstra's algorithm, which uses a priority queue to always expand the cheapest vertex.",
          },
        ],
      },
      {
        slug: "sorting-and-searching",
        name: "Sorting and Searching",
        description:
          "Bubble, selection, insertion, merge and quick sort with their costs and trade-offs, plus linear and binary search and the divide and conquer idea behind them.",
        cards: [
          {
            question:
              "How does bubble sort work, and what are its costs?",
            answer:
              "It repeatedly walks the array, swapping neighbors that are out of order, so the largest remaining value bubbles to the end. If a pass makes no swaps, you can stop. It's O(n²), O(n) best case with the early exit, and O(1) space. It's mostly taught, not used.",
          },
          {
            question:
              "How does selection sort work, and what are its costs?",
            answer:
              "Each pass scans the unsorted part to find the smallest value, then swaps it into the next position of the sorted part. After pass i, the first i items are final. It's O(n²) in every case, even on sorted input, because it always scans for the minimum. It uses O(1) space and makes few swaps, but the common implementation isn't stable.",
          },
          {
            question:
              "How does insertion sort work, and when is it a good choice?",
            answer:
              "Take each value from the second item on and shift larger values on its left one place right until it fits, like sorting cards in your hand. It's O(n²) in general but O(n) on nearly sorted data, with O(1) space. It's good for small or nearly sorted data.",
          },
          {
            question:
              "How do bubble, selection and insertion sort compare?",
            answer:
              "All three are O(n²) average and worst case, and all sort in place with O(1) space. Insertion sort and bubble sort (with early exit) are O(n) best case on sorted input; selection sort is always O(n²). Insertion sort usually performs best of the three in practice. None is used for large data, where O(n log n) algorithms win.",
          },
          {
            question:
              "What is divide and conquer?",
            answer:
              "It splits a problem into smaller subproblems of the same kind, solves each, then combines the answers. Merge sort splits the array in half and merges the sorted halves. Binary search keeps only one half each step. Halving gives the log n factor.",
          },
          {
            question:
              "How does merge sort work?",
            answer:
              "It splits the array in half until each piece has one item, which is already sorted. Then it merges pairs of sorted pieces into bigger ones. function mergeSort(a) { if (a.length <= 1) return a; const mid = Math.floor(a.length / 2); return merge(mergeSort(a.slice(0, mid)), mergeSort(a.slice(mid))); } It's O(n log n) in every case but needs O(n) extra space.",
          },
          {
            question:
              "How does the merge step work?",
            answer:
              "Take two sorted arrays and build one. Keep an index in each, compare the current items, push the smaller to the result and advance that index. When one runs out, append the rest of the other. function merge(a, b) { const out = []; let i = 0, j = 0; while (i < a.length && j < b.length) out.push(a[i] <= b[j] ? a[i++] : b[j++]); return out.concat(a.slice(i), b.slice(j)); } It's O(a + b).",
          },
          {
            question:
              "How does quicksort work, and what are its complexities?",
            answer:
              "Pick a pivot, move smaller items before it and larger ones after it, then recursively sort both sides. Average time is O(n log n). The worst case is O(n²), when the pivot is always the smallest or largest, like the first item of a sorted array. It sorts in place.",
          },
          {
            question:
              "How do you avoid quicksort's worst case?",
            answer:
              "Choose the pivot better. Pick a random item, or the median of the first, middle and last items, instead of always the first or last. That makes a lopsided split on every level extremely unlikely, even on sorted input. The worst case depends on the pivot, not on the data being hard.",
          },
          {
            question:
              "Merge sort or quicksort: which would you choose?",
            answer:
              "Merge sort guarantees O(n log n) and is stable, but uses O(n) extra space. Quicksort is usually faster in practice because it sorts in place, but it has an O(n²) worst case. For small or nearly sorted data, insertion sort can beat both.",
          },
          {
            question:
              "What does it mean for a sort to be stable?",
            answer:
              "A stable sort keeps items that compare as equal in their original relative order. It matters when you sort records by more than one field: sort by name, then stably by city, and the people in each city stay in name order. Merge sort and insertion sort are stable; quicksort and selection sort usually aren't. JavaScript's built-in sort is stable.",
          },
          {
            question:
              "What's the best time complexity a comparison-based sort can achieve?",
            answer:
              "O(n log n). Any algorithm that sorts only by comparing items needs about n log n comparisons in the worst case, so merge sort and quicksort are as good as general sorting gets. Sorts like counting sort can beat it when the values are small integers in a known range, because they don't compare items. In practice you'd call the built-in sort.",
          },
          {
            question:
              "How does binary search work, and what must be true about the data?",
            answer:
              "The data must be sorted. Compare the target with the middle item: if equal, you're done; if smaller, search the left half; otherwise the right half. Each step halves the range, so it's O(log n). let lo = 0, hi = a.length - 1; while (lo <= hi) { const mid = Math.floor((lo + hi) / 2); if (a[mid] === t) return mid; if (a[mid] < t) lo = mid + 1; else hi = mid - 1; } return -1.",
          },
          {
            question:
              "What are the common mistakes in writing binary search?",
            answer:
              "Off-by-one errors. Use lo <= hi so a one-item range is still checked. Move to mid + 1 or mid - 1, not mid, or the loop can run forever. Compute mid as Math.floor((lo + hi) / 2). And remember it only works on sorted data. Walk through an empty array and a one-element array before you say you're done.",
          },
          {
            question:
              "How would you write binary search recursively, and how does it compare with the loop?",
            answer:
              "Pass the range as arguments: function search(a, t, lo = 0, hi = a.length - 1) { if (lo > hi) return -1; const mid = Math.floor((lo + hi) / 2); if (a[mid] === t) return mid; return a[mid] < t ? search(a, t, mid + 1, hi) : search(a, t, lo, mid - 1); } Time is O(log n) either way, but the loop uses O(1) space, so it's usually preferred.",
          },
          {
            question:
              "When is linear search better than binary search?",
            answer:
              "When the data is unsorted, small, or searched only once. Binary search needs sorted data, and sorting first costs O(n log n), which is more than one linear O(n) scan. If you'll search the same data many times, sorting once and then using binary search pays off. If you need many lookups by key, a hash table or Set is often better still.",
          },
        ],
      },
      {
        slug: "solving-coding-interview-problems",
        name: "Solving Coding Interview Problems",
        description:
          "How to approach a coding problem out loud, plus the patterns first-job interviews use most: frequency counting, two pointers, sliding window, Sets for seen values, and recursion versus loops.",
        cards: [
          {
            question:
              "How do you approach a coding problem in an interview?",
            answer:
              "Talk through it in steps. Restate the problem and ask clarifying questions about inputs and empty cases. Work an example by hand. Describe a simple brute-force solution and state its complexity. Then look for a better approach, usually a better data structure or avoiding repeated work. Code it cleanly, test it with a normal case and an edge case, and finish by stating the time and space complexity.",
          },
          {
            question:
              "Why start with a brute-force solution?",
            answer:
              "It proves you understand the problem and gives you a working baseline. Interviewers prefer a correct slow answer you improve over silence. Say what's slow, like \"this is O(n²) because of the nested loop, so a hash map could fix it.\"",
          },
          {
            question:
              "What should you do when you're stuck in an interview?",
            answer:
              "Keep talking. Say what you've tried and where it breaks. Go back to a tiny example and do it by hand, because your steps are often the algorithm. If it's still not working, ask for a hint. That's normal and not a failure.",
          },
          {
            question:
              "How do you test your solution before saying you're done?",
            answer:
              "Trace the code by hand with one normal input, writing the variable values at each step. Then try the edge cases: empty input, a single item, duplicates, negative numbers, all items equal, and the largest case. Check boundaries in loops for off-by-one mistakes. Finding your own bug before the interviewer does is a good sign, so do it out loud.",
          },
          {
            question:
              "How does frequency counting with a Map or object work, and how would you check whether two strings are anagrams?",
            answer:
              "Count how many times each item appears in one pass, then compare counts. For anagrams, return false if the lengths differ, then count the first string's characters with counts[ch] = (counts[ch] || 0) + 1, subtract for the second, and check no count goes below zero. It's O(n). Sorting both strings is simpler but O(n log n).",
          },
          {
            question:
              "How would you find the first non-repeating character in a string?",
            answer:
              "Make two passes. In the first, build a frequency map of every character. In the second, walk the string in order and return the first character whose count is 1, or null if none does. Both passes are O(n), so the total is O(n) time and O(k) space. The second pass over the string, not the map, guarantees you get the first one in original order.",
          },
          {
            question:
              "How would you solve two sum on an unsorted array?",
            answer:
              "Loop through once with a Map from value to index. For each number, compute need = target - num. If the map already has need, return both indices; otherwise store the number. It's O(n) time and O(n) space, replacing the O(n²) check of every pair. The key idea is that you look up what you need from the numbers you've already seen, in O(1) each.",
          },
          {
            question:
              "When do you use two pointers, and how would you check whether a string is a palindrome?",
            answer:
              "Use two pointers on a sorted array or a string when you can work from both ends. For a palindrome, put one pointer at each end, compare the characters, and move inward. Any mismatch means it isn't one. It's O(n) time and O(1) space.",
          },
          {
            question:
              "How would you find a pair in a sorted array that adds up to a target?",
            answer:
              "Put one pointer at the start and one at the end and add the values. If the sum is too small, move the left pointer right. If too big, move the right pointer left. It's O(n) time and O(1) space, which beats the Map solution on space.",
          },
          {
            question:
              "What is the sliding window technique, and how would you find the maximum sum of k consecutive items?",
            answer:
              "A sliding window keeps a running value for a range and updates it as the range moves, instead of recalculating. For the max sum of k items: function maxSum(a, k) { let sum = 0; for (let i = 0; i < k; i++) sum += a[i]; let best = sum; for (let i = k; i < a.length; i++) { sum += a[i] - a[i - k]; best = Math.max(best, sum); } return best; } It's O(n) instead of O(n * k).",
          },
          {
            question:
              "How would you find the length of the longest substring without repeating characters?",
            answer:
              "Use a window with a Set. Move the right end forward. If the character is already in the window, remove characters from the left until the duplicate is gone, then add the new one. Track the largest window. Each character enters and leaves once, so it's O(n).",
          },
          {
            question:
              "When would you use a Set in a coding problem?",
            answer:
              "Use a Set when you only need to know whether you've seen a value, in O(1) average. It fits checking for duplicates, finding common values in two arrays, and tracking visited nodes. It replaces includes() inside a loop, which is O(n²).",
          },
          {
            question:
              "Should you solve a problem recursively or with a loop?",
            answer:
              "Choose a loop for simple repetition, because it's faster and uses O(1) space. Choose recursion when the data is nested or splits into smaller copies of itself, like trees and merge sort. Whichever you pick, say its space cost.",
          },
        ],
      },
    ],
  },
  {
    slug: "database-concepts",
    name: "Database Concepts",
    description:
      "Database fundamentals for interviews: SQL vs NoSQL, ACID, CAP and eventual consistency, scaling, replication and sharding, data modeling, keys, normalization, indexes and transactions.",
    sets: [
      {
        slug: "sql-vs-nosql-scaling-and-hosting",
        name: "SQL vs NoSQL, Scaling and Hosting",
        description:
          "Relational vs non-relational databases, ACID, CAP, eventual consistency, scaling, replication, sharding, and where a database runs.",
        cards: [
          {
            question:
              "What's the main difference between a relational (SQL) and a non-relational (NoSQL) database?",
            answer:
              "A relational database stores data in tables with a fixed schema, links them with keys and is queried with SQL. NoSQL covers databases that don't use that table model, like document or key-value stores, and they usually allow flexible record shapes. Neither is better in general.",
          },
          {
            question:
              "What is a database schema, and how do SQL and NoSQL databases treat it?",
            answer:
              "A schema describes the shape of the data: tables, fields, types and constraints. A relational database enforces it, so a row with a wrong type is rejected. Many NoSQL databases are schema-flexible, which makes changes easy but leaves your code to keep the data consistent.",
          },
          {
            question:
              "What are the main types of NoSQL databases, with an example of each?",
            answer:
              "Document stores keep JSON-like documents (MongoDB). Key-value stores map a key to a value and are fast for caching (Redis). Wide-column stores handle huge write volumes (Cassandra). Graph databases store nodes and edges for relationship-heavy data (Neo4j).",
          },
          {
            question:
              "When would you choose a relational database, and when a NoSQL one?",
            answer:
              "Choose relational when the data is structured, relationships matter, and you need transactions, like orders or payments. Choose NoSQL when the data shape varies a lot, you need huge scale, or you want something like a cache. Relational is a safe default.",
          },
          {
            question:
              "When would you pick PostgreSQL over MongoDB for a project, and when the reverse?",
            answer:
              "I'd pick PostgreSQL when the data is relational and I need joins, constraints and consistency, like users and orders. I'd pick MongoDB when documents are nested, their shape changes often, and they're read and written whole. The data shape should decide.",
          },
          {
            question:
              "Do SQL databases scale vertically and NoSQL databases scale horizontally?",
            answer:
              "That's a tendency, not a rule. Relational databases were easiest to scale vertically because joins across machines are hard, and many NoSQL systems were built to scale horizontally. But Postgres can use replicas and sharding, and some NoSQL stores run on one node.",
          },
          {
            question:
              "What's the difference between vertical and horizontal scaling?",
            answer:
              "Vertical scaling means giving one machine more CPU, RAM or disk. It's simple, but it has a ceiling and leaves a single point of failure. Horizontal scaling means adding more machines and spreading the load. It scales further, but it adds complexity like data distribution and consistency problems.",
          },
          {
            question:
              "What does ACID stand for, and what does each property guarantee?",
            answer:
              "Atomicity: a transaction fully happens or not at all. Consistency: it moves the database from one valid state to another, so constraints still hold. Isolation: concurrent transactions don't see each other's half-finished work. Durability: once committed, data survives a crash.",
          },
          {
            question:
              "What does the CAP theorem say?",
            answer:
              "When a network failure splits a distributed database, it can't be both consistent and available. It must choose. A consistent system refuses some requests rather than return stale data. An available one answers everything, even if some data is old.",
          },
          {
            question:
              "Is CAP a NoSQL-only idea, and do NoSQL databases always pick availability?",
            answer:
              "No to both. CAP applies to any distributed system, including a replicated Postgres setup. Cassandra leans toward availability, while MongoDB by default favors consistency. A single-node database isn't distributed, so CAP doesn't really apply.",
          },
          {
            question:
              "What is eventual consistency, and what does BASE mean?",
            answer:
              "Eventual consistency means replicas will end up with the same value if writes stop, but a read right after a write may return old data. BASE (Basically Available, Soft state, Eventually consistent) is this style, the opposite trade-off to ACID. It suits like-counts, not account balances.",
          },
          {
            question:
              "What's the difference between replication and sharding?",
            answer:
              "Replication copies the same data to several nodes. It gives you failover and extra read capacity. Sharding splits the data across nodes, so storage and writes scale out, but cross-shard queries get harder. Real systems often use both.",
          },
          {
            question:
              "What problem can replication lag cause, and how do you handle it?",
            answer:
              "A replica can be a little behind the primary. A user who saves a change and then reads from a replica may not see it. A common fix is to read from the primary right after a write.",
          },
          {
            question:
              "How do you choose a good shard key?",
            answer:
              "A good shard key spreads data and traffic evenly and matches your common queries. A key that only increases, like a timestamp, sends all new writes to one shard. A hashed user ID is a common choice. Changing the key later is expensive.",
          },
          {
            question:
              "What's the difference between a self-hosted and a managed (cloud) database?",
            answer:
              "With a self-hosted database, you run the servers and handle patching, backups and scaling. You get full control, but it costs engineering time. A managed service (Atlas, RDS, Neon) does the operations for you, but costs more and gives you less low-level control.",
          },
        ],
      },
      {
        slug: "data-modeling-keys-indexes-and-transactions",
        name: "Data Modeling, Keys, Indexes and Transactions",
        description:
          "Data modeling, relationship types, keys, normalization, how indexes work and their trade-offs, precomputed values, and transactions.",
        cards: [
          {
            question:
              "What is data modeling, and why is it considered hard?",
            answer:
              "Data modeling is deciding what entities your app has, what fields each holds and how they relate, then mapping that onto the database. It's hard because there's rarely one right answer, and fixing a bad model after you have production data is expensive.",
          },
          {
            question:
              "What are the three types of relationships between data, with an example of each?",
            answer:
              "One-to-one: each record matches at most one on the other side, like a user and their profile. One-to-many: one record relates to many, like an author and their posts. Many-to-many: both sides relate to many, like students and courses.",
          },
          {
            question:
              "What is the difference between a primary key and a foreign key?",
            answer:
              "A primary key uniquely identifies each row in a table. It can't be null or duplicated. A foreign key is a column that refers to another table's primary key, like posts.author_id pointing at users.id, and the database stops you pointing at a row that doesn't exist.",
          },
          {
            question:
              "How do you model a one-to-many and a many-to-many relationship in a relational database?",
            answer:
              "For one-to-many, put a foreign key on the many side: each post has an author_id. For many-to-many, add a join table with one foreign key to each side, such as enrollments with student_id and course_id. It can also store data about the link, like an enrollment date.",
          },
          {
            question:
              "What is normalization, and what is the opposite approach?",
            answer:
              "Normalization means storing each fact once and linking records by key instead of copying data, like one customers row that orders point to. That avoids having to change the same fact in many places. Denormalization deliberately duplicates data so reads need fewer joins.",
          },
          {
            question:
              "What are the first three normal forms, in simple terms?",
            answer:
              "First normal form: every column holds a single value, with no lists in a field. Second: every non-key column depends on the whole primary key. Third: non-key columns depend only on the key, not on each other. In short, each column depends on the key, the whole key, and nothing but the key.",
          },
          {
            question:
              "When would you denormalize, and what does it cost?",
            answer:
              "Denormalize when reads far outnumber writes and a join is a measured bottleneck, like copying an author name onto each post. The cost is that every copy must be kept in sync, or they get out of step. Start normalized and denormalize with evidence.",
          },
          {
            question:
              "What is precomputed (denormalized) aggregate data, and when is it worth it?",
            answer:
              "It means storing a calculated summary next to what it describes, like an average rating and rating count on a product, instead of recalculating from all the reviews each time. Reads become one cheap lookup. The cost is updating it whenever a review changes, or it goes stale.",
          },
          {
            question:
              "How does a database index work, and why does it speed up queries?",
            answer:
              "An index is a separate structure, usually a B-tree, that keeps a column's values sorted with pointers to the rows. Without it, the database checks every row. With it, the database can jump straight to the matches, like the index at the back of a book.",
          },
          {
            question:
              "Why not index every column?",
            answer:
              "Indexes aren't free. Each one takes disk and memory, and every insert, update or delete must also update every index on the table, which slows writes. Index the columns you actually filter, join and sort by.",
          },
          {
            question:
              "When might an index not be worth adding?",
            answer:
              "On tables that are written often but rarely read, since every write pays for it. On very small tables, where a full scan is already fast. On columns with few distinct values, like a boolean, where the database will usually scan anyway.",
          },
          {
            question:
              "What does a unique index do?",
            answer:
              "A unique index makes the database reject any insert or update that would create a duplicate value. It's how you enforce rules like one account per email, and it's safer than checking in application code, which can race when two requests arrive together.",
          },
          {
            question:
              "What is a compound index, and why does column order matter?",
            answer:
              "A compound index covers several columns, like (price, rating). It's sorted by the first column, then the second within it. So it helps queries that filter on the first column, but generally not ones that filter only on the second.",
          },
          {
            question:
              "How do you decide which indexes to add?",
            answer:
              "Start from your real queries. Find the slow ones, run EXPLAIN and look for full table scans on large tables. Then index the columns used in WHERE, JOIN and ORDER BY, and measure again. Don't guess.",
          },
          {
            question:
              "What is a database transaction, and when do you need one?",
            answer:
              "A transaction groups several operations so they all succeed or all roll back. You need one when changes must stay consistent together, like debiting one account and crediting another. If a step fails, no partial change remains.",
          },
          {
            question:
              "What are transaction isolation levels, and what problems do they prevent?",
            answer:
              "Isolation levels control how much concurrent transactions can see of each other. Lower levels allow problems like dirty reads, which means seeing uncommitted data. Higher levels prevent more problems, with serializable acting as if transactions ran one at a time, but they're slower. Postgres defaults to read committed.",
          },
          {
            question:
              "Do NoSQL databases support transactions?",
            answer:
              "It depends on the database. Most guarantee atomic writes for a single document, which is why related data is often kept in one document. Some, like MongoDB, also offer multi-document transactions. Check what yours promises.",
          },
        ],
      },
    ],
  },
  {
    slug: "developer-tools",
    name: "Developer Tools",
    description:
      "Everyday tools for junior full-stack developers: Git and GitHub workflow, branching, merging, undoing changes, and testing and documenting APIs with Postman.",
    sets: [
      {
        slug: "git-basics-and-commit-workflow",
        name: "Git Basics and the Commit Workflow",
        description:
          "Git vs GitHub, the three areas, clone, status, add, commit, diff, log, push, pull and fetch, plus what to keep out of a repo with .gitignore.",
        cards: [
          {
            question:
              "What's the difference between Git and GitHub?",
            answer:
              "Git is a distributed version control system that runs on your machine and tracks changes to files as a history of commits. GitHub is a hosting service for Git repositories that adds a shared remote, pull requests, code review and issues. You can use Git without GitHub, but not GitHub without Git.",
          },
          {
            question:
              "What are the working directory, the staging area and the repository?",
            answer:
              "The working directory holds the files you edit. The staging area holds the changes you've picked for the next commit. The repository, in the .git folder, holds committed snapshots. Staging lets you build focused commits, like a bug fix without unrelated edits.",
          },
          {
            question:
              "How do git init and git clone differ?",
            answer:
              "git init turns the current folder into a new, empty repository with no remote. git clone downloads a full copy of an existing remote repository, with all files and history, and sets up a remote called origin pointing at the source. You use init to start a project and clone the first time you get a project that already exists.",
          },
          {
            question:
              "What is HEAD in Git?",
            answer:
              "HEAD is a pointer to the commit you currently have checked out. Normally it points to a branch name, and that branch points to its latest commit, so a new commit moves the branch and HEAD along with it. Many commands use it as a shortcut: HEAD means the latest commit, HEAD~1 is its parent, and git diff HEAD compares against it.",
          },
          {
            question:
              "How do you see the current state of your working directory and staging area?",
            answer:
              "Run git status. It shows the current branch, whether it's ahead of or behind its remote branch, and three groups of files: staged changes ready to commit, modified files not yet staged, and untracked files Git doesn't know about. It's the first command to run before committing, because it shows what will and won't be included.",
          },
          {
            question:
              "How do you stage and commit only some of your changes?",
            answer:
              "Stage exactly what you want with git add file, or git add -p to pick parts of a file, then run git commit -m \"message\". Be careful with git add ., which stages everything in the folder, including things you didn't mean to.",
          },
          {
            question:
              "What makes a good commit message?",
            answer:
              "A short summary line of about 50 characters in the imperative mood, such as \"Fix login redirect for expired sessions\". If needed, leave a blank line and explain why the change was made, because the diff already shows what changed. Keep each commit to one logical change. That makes history easy to read, review, revert and search.",
          },
          {
            question:
              "What's the difference between git diff, git diff --staged and git diff HEAD?",
            answer:
              "Plain git diff shows unstaged changes in your working directory. git diff --staged shows what's staged for the next commit. git diff HEAD compares both against the last commit. Untracked files don't appear until you git add them.",
          },
          {
            question:
              "How do you read the commit history?",
            answer:
              "git log lists commits, newest first. git log --oneline shows one line per commit, and adding --graph --all draws how branches diverge and merge. git log -p shows the changes in each commit, and git show hash displays a single commit.",
          },
          {
            question:
              "What's the difference between git commit and git push?",
            answer:
              "git commit saves a snapshot to your local repository only. Nobody else sees it. git push uploads your local commits on a branch to a remote such as origin, so teammates can pull them and a pull request can be opened. You can make many commits offline and push when you're ready.",
          },
          {
            question:
              "What's the difference between git fetch and git pull?",
            answer:
              "git fetch downloads new commits and updates remote-tracking branches like origin/main, but doesn't touch your working files or current branch. git pull is a fetch followed by a merge into your current branch. Fetch first when you want to inspect changes before combining them.",
          },
          {
            question:
              "What is .gitignore and what should go in it?",
            answer:
              "It lists file patterns Git should not track, like node_modules/, dist/, .env files with secrets and OS files such as .DS_Store. That keeps the repo small and stops sensitive files being committed. It doesn't affect files already tracked.",
          },
          {
            question:
              "Why shouldn't you commit node_modules or .env files?",
            answer:
              "node_modules is huge and can be recreated from package.json and the lockfile with npm install, so committing it bloats the repo and causes noisy diffs. .env holds secrets like API keys and database passwords, and anyone with repo access, or the public if it's open, could read them. Commit a .env.example with the variable names but no real values.",
          },
        ],
      },
      {
        slug: "branching-merging-and-team-workflow",
        name: "Branching, Merging and Team Workflow",
        description:
          "Branches, merge vs rebase, conflicts, the feature-branch and pull request workflow, code review, forks, tags, versioning and branching strategies.",
        cards: [
          {
            question:
              "What are branches, and why do teams use them?",
            answer:
              "A branch is a lightweight pointer to a commit, so creating one is cheap. Teams use branches to work on a feature or fix without breaking main or blocking each other. Finished work is merged back, usually through a pull request.",
          },
          {
            question:
              "How do you create and switch branches?",
            answer:
              "git switch -c feature/login creates a branch and moves onto it. git switch main moves to an existing one. The older git checkout -b feature/login does the same and still works everywhere. Commit or stash your changes first if they would conflict with the other branch.",
          },
          {
            question:
              "How do you publish a new local branch to the remote?",
            answer:
              "Run git push -u origin feature/login. The branch is created on origin, and -u (--set-upstream) links your local branch to it. After that, plain git push and git pull work on that branch without extra arguments, and git status can tell you if you're ahead or behind. Without -u, Git will ask you to set the upstream the first time.",
          },
          {
            question:
              "How do you delete a branch once it's merged?",
            answer:
              "git branch -d feature/login deletes the local branch, and refuses if it has unmerged commits. git branch -D forces it. To delete it on the remote, run git push origin --delete feature/login. Deleting a merged branch loses no history.",
          },
          {
            question:
              "What's the difference between merging and rebasing?",
            answer:
              "Merge joins two branches with a merge commit and keeps the real history. Rebase replays your commits on top of another branch, giving a straight, linear history. Never rebase commits others have already pulled, because it rewrites history.",
          },
          {
            question:
              "What is a fast-forward merge?",
            answer:
              "It happens when the target branch has no new commits since you branched, so Git just moves its pointer forward to your latest commit and creates no merge commit. If both branches have new commits, Git makes a merge commit instead.",
          },
          {
            question:
              "What is a merge conflict, and how do you resolve it?",
            answer:
              "A merge conflict happens when two branches change the same lines, so Git can't decide which version to keep. Git marks the spot in the file. I open it, choose or combine the right code, remove the markers, then add and commit the file.",
          },
          {
            question:
              "How do you keep a feature branch up to date with main?",
            answer:
              "Fetch, then either merge origin/main into your branch or rebase your branch onto it. Merging is safe and keeps history as it happened. Rebasing gives a cleaner linear history but rewrites your commits, so you need git push --force-with-lease afterwards if the branch was already pushed. Do this often to keep conflicts small.",
          },
          {
            question:
              "How do you compare two branches, and see what changed on your branch?",
            answer:
              "git diff main feature compares the two branch tips directly. If main has moved on, that also shows main's new work as if you had removed it. To see only what your branch added, use git diff main...feature. git log main..feature lists the commits on your branch that aren't on main.",
          },
          {
            question:
              "What is a pull request, and what does the feature-branch workflow look like?",
            answer:
              "A pull request asks to merge one branch into another and gives the team a place to review the change. In the feature-branch workflow, you create a branch off main, commit, push and open a PR. After review and passing checks, it's merged and the branch deleted.",
          },
          {
            question:
              "What do you look for in a code review, and how do you take feedback?",
            answer:
              "Check correctness, edge cases, readability, tests, security issues such as unvalidated input or leaked secrets, and fit with the codebase. Keep PRs small so they can be reviewed well. Comment on the code, not the person, and explain why. As an author, answer every comment, push fixes, and ask when something is unclear instead of arguing.",
          },
          {
            question:
              "What is a fork, and how does it differ from a branch or a clone?",
            answer:
              "A fork is your own copy of someone else's repository on the hosting service, used in open source when you can't push to the original. You clone your fork, work on a branch, push it, and open a PR back to the original, which is often named upstream. A branch lives inside one repository. A clone is a local copy.",
          },
          {
            question:
              "What are Git tags, and how do you create one?",
            answer:
              "A tag is a fixed label on a specific commit, usually marking a release like v1.0.0. Unlike a branch, it doesn't move. Create one with git tag -a v1.0.0 -m \"Initial release\". Tags aren't pushed by default, so use git push origin v1.0.0.",
          },
          {
            question:
              "How should you manage versions of a project in Git? Why not use V1 and V2 folders?",
            answer:
              "Git history already is the version history. Copying the project into V1 and V2 folders duplicates code and loses history. Instead, tag each release, like v1.0.0, and optionally keep a release branch for patches.",
          },
          {
            question:
              "What are common branching strategies?",
            answer:
              "Feature branching uses short-lived branches off main that merge through pull requests, and it's the common default. Git Flow adds develop, release and hotfix branches. Trunk-based development merges small changes to main very often.",
          },
        ],
      },
      {
        slug: "undoing-changes-and-history",
        name: "Undoing Changes and Rewriting History",
        description:
          "Discarding and unstaging changes, amend, reset modes, revert, stash, cherry-pick, reflog, detached HEAD, finding bugs with blame and bisect, and handling a leaked secret.",
        cards: [
          {
            question:
              "How do you discard uncommitted changes to a file, and can you get them back?",
            answer:
              "Run git restore file. It puts the file back to the staged version, or to the last commit if nothing was staged. Changes that were never staged or committed can't be recovered, so check git diff first. The older command is git checkout -- file.",
          },
          {
            question:
              "How do you unstage a file without losing your edits?",
            answer:
              "Run git restore --staged file. The file leaves the staging area, but your changes stay in the working directory, so it's safe. The older equivalent is git reset HEAD file. Use it when git add picked up a file you didn't want in the next commit, such as a debug file or an unrelated edit.",
          },
          {
            question:
              "When would you use git commit --amend, and when shouldn't you?",
            answer:
              "git commit --amend replaces the most recent commit, so you can fix its message or add a forgotten file. It creates a new commit hash, so it rewrites history. Use it only on local commits. After pushing, make a new commit instead.",
          },
          {
            question:
              "What do git reset --soft, --mixed and --hard do?",
            answer:
              "All three move the current branch back to an earlier commit, such as git reset HEAD~1. They differ in what happens to your changes. --soft keeps them staged. --mixed, the default, unstages them but keeps the files as they are. --hard also discards them from the working directory, which is destructive for uncommitted work.",
          },
          {
            question:
              "What's the difference between git revert and git reset?",
            answer:
              "git revert creates a new commit that does the opposite of an earlier commit and leaves history intact, so it's safe on shared branches. git reset moves the branch pointer back, which rewrites history. Use revert for commits that are already pushed and reset for cleaning up local commits.",
          },
          {
            question:
              "How would you undo a bad commit that's already on main?",
            answer:
              "Use git revert hash, then push the new commit. It adds a commit that cancels the change, so nobody's history breaks. Resetting main and force pushing would break everyone who already pulled it.",
          },
          {
            question:
              "What does git stash do, and when would you use it?",
            answer:
              "git stash saves your uncommitted changes on a stack and gives you a clean working directory. Use it when you need to switch branches for an urgent fix but aren't ready to commit. git stash pop restores the latest stash and removes it, git stash apply restores without removing, and git stash list shows them. Untracked files need git stash -u.",
          },
          {
            question:
              "What is git cherry-pick?",
            answer:
              "git cherry-pick hash copies one commit from another branch onto your current branch as a new commit. It's useful for taking a single bug fix to a release branch without merging everything else. Use it sparingly, because the copy has a different hash and can cause duplicate-change conflicts when the branches merge later.",
          },
          {
            question:
              "How can you recover a commit you thought you lost?",
            answer:
              "Use git reflog, which lists where HEAD has recently pointed, including commits dropped by a hard reset, a bad rebase or a deleted branch. Find the commit hash, then git switch -c rescue hash or git reset --hard hash to get it back. Reflog is local and entries expire after weeks, so act fairly soon.",
          },
          {
            question:
              "What is a detached HEAD, and how do you get out of it?",
            answer:
              "Detached HEAD means HEAD points straight at a commit instead of a branch, for example after checking out a commit hash or tag. Commits made there belong to no branch. To keep them, run git switch -c new-branch. Otherwise, git switch main.",
          },
          {
            question:
              "How would you find which commit introduced a bug?",
            answer:
              "Start with git blame file to see who last changed each line, and git log -p to read the changes. For a bug with no obvious source, use git bisect. You mark a bad commit and a known good one, and Git checks out commits in between, halving the range each time, until you say good or bad and it names the first bad commit.",
          },
          {
            question:
              "What do you do if you accidentally commit a secret?",
            answer:
              "Treat the secret as compromised and rotate it right away: revoke the key and issue a new one. Deleting it in a later commit isn't enough, because it stays in history and in any clones. Then remove it from history if needed and add the file to .gitignore. Rotating comes first.",
          },
        ],
      },
      {
        slug: "postman-and-api-testing",
        name: "Postman and API Testing",
        description:
          "Testing and documenting APIs with Postman: environments and variables, scripting auth tokens, Bearer auth, collections, automated tests and publishing documentation safely.",
        cards: [
          {
            question:
              "What is Postman, and why use it when building an API?",
            answer:
              "Postman is an API client for sending HTTP requests and inspecting responses without building a frontend. You can test endpoints as you write them, set headers, bodies and auth, and save requests in collections. Insomnia and curl do similar jobs.",
          },
          {
            question:
              "What is an environment in Postman, and why use one?",
            answer:
              "An environment is a named set of variables for one context, such as development or production. The usual one is the base URL, used as {{URL}} in requests. Switching environments changes every request at once, so you don't edit URLs by hand.",
          },
          {
            question:
              "What variable scopes does Postman have, and which should you use?",
            answer:
              "Postman has global, collection, environment and local scopes, and the narrowest scope wins when names collide. Use environment variables for values that change between deployments, like the base URL and tokens, and collection variables for values shared by one API. Globals are easy to overuse.",
          },
          {
            question:
              "How do you use a variable for the base URL in a request?",
            answer:
              "Create an environment variable, for example URL set to http://localhost:3000 in development and your real API address in production. Then write the request as {{URL}}/api/v1/users. Postman fills in the value of whichever environment is selected. If the variable shows as unresolved, no environment is selected or the name is misspelled.",
          },
          {
            question:
              "How do you log in once and reuse the token in every request?",
            answer:
              "Add a post-response script to the login request that saves the token: pm.environment.set(\"jwt\", pm.response.json().token). Protected requests then use {{jwt}} for auth. Each login refreshes it, so you never copy and paste tokens.",
          },
          {
            question:
              "How do you send a JWT as a Bearer token in Postman?",
            answer:
              "On the request's Authorization tab, choose Bearer Token and enter {{jwt}}. Postman then sends the header Authorization: Bearer <token>. You can add the header by hand with the same value, but the tab is cleaner. Bearer auth is also what you'd use from any other client, so the header format is what you should remember.",
          },
          {
            question:
              "What if your API sends the JWT in a cookie instead of the response body?",
            answer:
              "Postman keeps cookies per domain and sends them back automatically, so after login a protected request may work without any Authorization header. You can view them under Cookies. Clear cookies when testing auth failures, because a stale cookie can hide a missing header.",
          },
          {
            question:
              "How do you avoid setting auth on every request in a collection?",
            answer:
              "Set the authorization once on the collection or a folder, for example Bearer {{jwt}}, and leave each request's auth set to Inherit from parent. Public requests like signup and login can be set to No Auth. This removes repetition, and changing how auth works means editing one place.",
          },
          {
            question:
              "How do you organize a collection?",
            answer:
              "Group requests into folders by resource, such as Auth, Users and Orders, and name each request by what it does, like Create order. Put shared auth and variables on the collection. Order requests so a flow reads top to bottom, like signup, login, then protected calls.",
          },
          {
            question:
              "What should you check when testing an endpoint?",
            answer:
              "Check the status code, the response body's shape and values, and useful headers like Content-Type. Test the happy path and the failures: missing or invalid fields (400 or 422), no token (401), wrong role (403), a missing resource (404). Also check side effects, such as that a created record shows up in the next GET and that a deleted one is gone.",
          },
          {
            question:
              "How do you write automated tests in Postman?",
            answer:
              "In a request's post-response script, use pm.test with pm.expect assertions, for example pm.test(\"returns 201\", () => pm.response.to.have.status(201)) and pm.expect(pm.response.json().data.id).to.exist. Run a whole collection with the Collection Runner. Newman, Postman's command-line runner, lets you run the same collection in CI.",
          },
          {
            question:
              "Why is API documentation important?",
            answer:
              "It tells teammates and outside developers how to use the API without reading the code: endpoints, parameters, auth, and example requests and responses. It speeds up onboarding. It must be kept up to date, so generating it from a collection or OpenAPI spec beats writing it by hand.",
          },
          {
            question:
              "How do you publish API documentation without leaking secrets?",
            answer:
              "Remove real passwords, tokens and API keys from saved requests and use variables instead. Keep secrets in an environment variable's current value, which stays local, and leave the initial value empty or fake, since that one is shared. Don't publish the environment with real values.",
          },
          {
            question:
              "What does published Postman documentation give you beyond a plain description?",
            answer:
              "It gives a public web page generated from the collection, showing each request with example responses and code snippets in languages like cURL and JavaScript. It updates as you change the collection, so check what's visible before each publish.",
          },
        ],
      },
      {
        slug: "frontend-component-workflow",
        name: "Frontend Component Workflow",
        description:
          "Tools and habits for building UI components on a team: developing components in isolation with Storybook, turning a design into a component, and inspecting the DOM and network in DevTools.",
        cards: [
          {
            question:
              "What is Storybook, and how does it help frontend teams?",
            answer:
              "Storybook is a tool for building UI components in isolation, outside the app. A story renders a component in one state, like loading, error or disabled, so you can develop each state easily. Teams also use it as living documentation of the component library.",
          },
          {
            question:
              "You receive a Figma design for a responsive dashboard card. How would you turn it into a React component?",
            answer:
              "Inspect the design for layout, spacing, colors and states like hover and empty. Identify the reusable pieces and the props they need. Build semantic, accessible HTML first, then style it and make it responsive, mobile-first. Handle edge cases like long text, then compare it to the design.",
          },
          {
            question:
              "How do you inspect the DOM and network requests in the browser?",
            answer:
              "Open DevTools by right-clicking an element and choosing Inspect, or with F12. The Elements tab shows the live DOM and CSS, and you can edit both to test changes. The Network tab lists every request with its status, headers, timing and response, which helps debug API calls. The Console tab lets you run JavaScript against the page.",
          },
        ],
      },
    ],
  },
  {
    slug: "devops",
    name: "Deployment and DevOps",
    description:
      "Getting an app live as a junior full-stack developer: deploying a MERN app, environments, builds, CI/CD, rollbacks, health checks and Docker.",
    sets: [
      {
        slug: "deploying-apps-and-ci-cd",
        name: "Deploying Apps and CI/CD",
        description:
          "How a junior full-stack developer gets an app live and keeps it safe: deploying a MERN app, environments, builds, CI/CD, rollbacks, health checks and Docker.",
        cards: [
          {
            question:
              "What is a build step, and what does it produce?",
            answer:
              "A build step turns your source code into files a server or browser can run. For a React app, npm run build bundles and minifies the code into a dist folder. You deploy that output, not your source.",
          },
          {
            question:
              "What's the difference between development, staging and production environments?",
            answer:
              "Development is your own machine, where you change code freely. Staging is a copy of production where you test a release before it goes live. Production is the live app real users depend on. Each has its own config, like database URLs, set through environment variables.",
          },
          {
            question:
              "What is cloud hosting, and what are some examples?",
            answer:
              "Cloud hosting means running your app on servers rented from a provider instead of owning hardware, and you pay for what you use. Vercel and Netlify suit frontends, Render and Railway suit full-stack apps, and AWS, Azure and GCP cover almost everything.",
          },
          {
            question:
              "How would you deploy a MERN app?",
            answer:
              "Split it into three parts. Host the built React app on a static host like Netlify or Vercel, run the Express API on a host like Render, and use a managed database like MongoDB Atlas. Keep secrets and the API URL in environment variables, and set CORS to allow only the frontend's origin.",
          },
          {
            question:
              "How do environment variables work for a React frontend, and what should never go in them?",
            answer:
              "Frontend environment variables are baked into the JavaScript at build time, so every visitor can see them. In Vite they start with VITE_. Use them for public things like the API URL, never for database passwords or secret keys, which stay on the backend.",
          },
          {
            question:
              "After deploying a full-stack app, what do you check to make sure it works?",
            answer:
              "Open the live site and click through the main flows, like signing up and loading data. Check the browser's Network tab for CORS errors or requests still going to localhost. Then check the server logs. Most first-deploy bugs are a wrong environment variable or a missing CORS origin.",
          },
          {
            question:
              "What is continuous integration, and what happens when you open a pull request?",
            answer:
              "Continuous integration means developers merge often, and every change is built and tested automatically so problems show up fast. When you open a pull request, a CI server like GitHub Actions runs the linter, tests and build. If it fails, you fix it before merging.",
          },
          {
            question:
              "What stages does a CI/CD pipeline have, and what does it automate?",
            answer:
              "A pipeline automates the path from a code change to running software. A push or PR triggers it: it installs, builds, runs lint and tests, and stops if anything fails. Then it deploys to staging and, automatically or after approval, to production.",
          },
          {
            question:
              "What's the difference between continuous delivery and continuous deployment?",
            answer:
              "Both automate the release after CI, and differ in the last step. With continuous delivery, every passing change is ready to release but a person approves the push to production. With continuous deployment, every passing change goes live automatically.",
          },
          {
            question:
              "What do you do if a deploy breaks production?",
            answer:
              "Restore service first, then find the cause. The fastest fix is usually a rollback: redeploy the last good version, or revert the bad commit and let the pipeline redeploy. Then use the logs to find the cause and add a test so it's caught next time.",
          },
          {
            question:
              "What is a health check endpoint, and why is it useful?",
            answer:
              "A health check is a lightweight endpoint, like GET /health, that returns 200 when the app is running. Load balancers and uptime monitors call it to decide whether to send traffic or restart the app. In Express: app.get('/health', (req, res) => res.json({ status: 'ok' })). A deeper check can also ping the database and return 503 if it fails.",
          },
          {
            question:
              "What is Docker, and why is it useful for backend development?",
            answer:
              "Docker packages an app with its runtime and dependencies into an image, and a container is a running copy of that image. Because everything ships together, the app runs the same on a laptop, in CI and in production, which avoids works-on-my-machine problems.",
          },
          {
            question:
              "What is DevOps, and what are its advantages?",
            answer:
              "DevOps is a culture and set of practices that bring development and operations together, so one team builds, ships and runs the software. It relies on automation, CI/CD and monitoring, which means faster, more reliable releases and quicker recovery from failures.",
          },
        ],
      },
    ],
  },
  {
    slug: "express",
    name: "Express",
    description:
      "Building APIs with Express: routing, requests and responses, middleware, error handling, authentication and authorization, project structure, and security middleware.",
    sets: [
      {
        slug: "express-basics-and-routing",
        name: "Express Basics, Routing and Responses",
        description:
          "What Express is, how routes match requests, how to read params, queries and bodies, how to send responses, and how to format an API's output.",
        cards: [
          {
            question:
              "What is Express, and why use it instead of Node's built-in http module?",
            answer:
              "Express is a minimal web framework built on top of Node's http module. With the raw module, one function receives every request and you parse URLs, methods and bodies yourself. Express adds routing, a middleware pipeline and helpers like res.json() and req.params. It is unopinionated, so you choose your own database layer and folder structure.",
          },
          {
            question:
              "How do you create and start a minimal Express server?",
            answer:
              "Install it with npm i express, create an app, define a route and listen on a port: const app = require('express')(); app.get('/', (req, res) => res.send('ok')); app.listen(3000). In real projects the app is exported from app.js and a separate server.js calls listen.",
          },
          {
            question:
              "What is routing, and what are the parts of a route definition?",
            answer:
              "Routing means matching a request's HTTP method and path to a handler function. A definition has the method, the path and a handler that receives (req, res, next): app.get('/users', (req, res) => res.json(users)). The handler must send a response or call next.",
          },
          {
            question:
              "What's the difference between req.params, req.query and req.body, and when do you use each?",
            answer:
              "req.params holds values from the path, like the id in /users/:id. req.query holds the part after the ?, like /search?term=cat, used for filtering, sorting and pagination. req.body holds the data sent in a POST, PUT or PATCH, and needs a body parser. Params and query values arrive as text, so convert an id or page number yourself.",
          },
          {
            question:
              "How do you define and read route parameters, including optional ones?",
            answer:
              "Put a colon before the name in the path and read it from req.params: app.get('/users/:id', (req, res) => res.json({ id: req.params.id })). You can use several, like /users/:userId/posts/:postId. Values are always strings, so validate or convert them before use.",
          },
          {
            question:
              "Why is req.body undefined or empty, and how do you fix it?",
            answer:
              "Express does not read the request body by default. Add body-parsing middleware before your routes: app.use(express.json()) for JSON and app.use(express.urlencoded({ extended: true })) for HTML form posts. express.json only parses requests with a Content-Type of application/json, so a client that omits that header gets no parsed body.",
          },
          {
            question:
              "How does Express parse query strings, and what happens when a key is repeated?",
            answer:
              "Express parses the query string into req.query. If a key repeats, like /items?sort=price&sort=rating, the value becomes an array instead of a string, so code that calls string methods on it will throw. Treat req.query values as untrusted input and check their type.",
          },
          {
            question:
              "What does app.route() do, and when would you use it?",
            answer:
              "app.route(path) lets you chain several HTTP methods on one path, so you write the path once: app.route('/items').get(getAllItems).post(createItem). It avoids typos and keeps one resource's handlers together. The behavior is the same as separate app.get and app.post calls.",
          },
          {
            question:
              "Does the order of route definitions matter?",
            answer:
              "Yes. Express checks routes in the order they are registered, and the first handler that sends a response wins. If /users/:id comes before /users/me, a request for /users/me matches the first one and treats 'me' as an id. Put specific routes first, and the 404 and error handlers last.",
          },
          {
            question:
              "What do req and res represent in a handler?",
            answer:
              "req is the incoming request: method, URL, headers, params, query, body, and anything middleware attached, like req.user. res is the outgoing response, with methods to set the status and send data: status, json, send, redirect, cookie.",
          },
          {
            question:
              "What's the difference between res.send, res.json and res.end?",
            answer:
              "res.json(obj) sends JSON and sets the Content-Type to application/json, so use it in APIs. res.send() picks the type from what you give it: a string goes out as HTML, an object as JSON. res.end() just ends the response with no body handling. None of them stops your function, so return after sending.",
          },
          {
            question:
              "How do you set the status code and headers on a response?",
            answer:
              "Chain res.status() before the sender: res.status(201).json(newItem). Set headers with res.set('X-Name', 'value'). Typical choices are 200 for reads and updates, 201 for a created resource, 204 with no body for a delete, 400 for bad input and 404 for a missing resource.",
          },
          {
            question:
              "How do you serve static files in Express?",
            answer:
              "Use the built-in middleware: app.use(express.static(path.join(__dirname, 'public'))). A request for /logo.png then returns public/logo.png without any route handler. Build the path from __dirname so it works wherever the process is started.",
          },
          {
            question:
              "Why version your API, and how do you do it in Express?",
            answer:
              "Versioning lets you ship breaking changes without breaking clients that use the old behavior. The simplest way is a URL prefix: mount the routers under /api/v1 with app.use('/api/v1/tours', tourRouter), and later add /api/v2 next to it while v1 keeps working.",
          },
          {
            question:
              "What is the JSend response format?",
            answer:
              "JSend is one convention for a consistent JSON response shape. status is 'success' when the request worked, 'fail' for a rejected client request (4xx), and 'error' for a server failure (5xx). Example: res.json({ status: 'success', data: { user } }). What matters is that every endpoint uses the same shape.",
          },
          {
            question:
              "What does it mean to envelope a response, and what is a results field for?",
            answer:
              "Enveloping means wrapping the payload in an object instead of returning it bare, like { status, results, data: { tours } } rather than a plain array. The wrapper leaves room for extra information, such as results (the number of items) or pagination info, without breaking clients later.",
          },
          {
            question:
              "What changed in Express 5 that you'd notice day to day?",
            answer:
              "Express 5 is now the default version on npm. The biggest change is that rejected promises from async handlers go to the error middleware automatically. Route path syntax also changed, so app.get('*') becomes '/{*splat}', and req.body is undefined when no body parser ran. Some old methods were removed.",
          },
          {
            question:
              "Several endpoints return unrelated JSON shapes for similar successes and errors. How do you make them consistent?",
            answer:
              "Pick one response shape and enforce it in one place. For example, success is { status: 'success', data } and errors are { status: 'error', message }. Send successes through a small helper, and let one global error handler format every error.",
          },
        ],
      },
      {
        slug: "routers-controllers-and-project-structure",
        name: "Routers, Controllers and Project Structure",
        description:
          "How to organize an Express API: express.Router, mounting, controllers, MVC, folder layout and splitting app from server.",
        cards: [
          {
            question:
              "What is a controller, and why separate it from the route definitions?",
            answer:
              "A controller is a function, usually in its own file, that handles a request: it reads input from req, calls the model or other logic, and sends the response. Routes then only map a method and path to a controller. This keeps route files readable and lets you test handlers on their own.",
          },
          {
            question:
              "What is express.Router, and what problem does it solve?",
            answer:
              "express.Router() creates a mini-app that holds its own routes and middleware. You define routes on it, export it and mount it on the main app. It solves the one huge app.js problem by letting you group routes by resource (users, posts, auth) in separate files.",
          },
          {
            question:
              "What does it mean to mount a router?",
            answer:
              "Mounting attaches a router to a path prefix with app.use. For example, app.use('/api/v1/users', userRouter) sends every request starting with /api/v1/users to that router, and the router's own paths are relative to the prefix. So router.get('/:id') inside userRouter answers GET /api/v1/users/:id.",
          },
          {
            question:
              "How would you structure a router file for a resource?",
            answer:
              "Create the router, define the collection routes first, then the single-item routes, with the handlers imported from the controller, and export it: router.route('/').get(getAllUsers).post(createUser); router.route('/:id').get(getUser).patch(updateUser).delete(deleteUser). The router file holds no business logic.",
          },
          {
            question:
              "Why use one router per resource instead of a single router?",
            answer:
              "One router per resource (users, posts, auth) keeps files small and focused, so people can work on a feature without touching the others. It also lets you attach middleware to a single resource, like router.use(protect) on everything under /users, without affecting the rest of the app.",
          },
          {
            question:
              "Can routers be nested inside other routers?",
            answer:
              "Yes. A router can mount another router with router.use, which is how you build nested resources like /tours/:tourId/reviews: tourRouter.use('/:tourId/reviews', reviewRouter). By default the child router can't see the parent's params, so create it with express.Router({ mergeParams: true }) to read req.params.tourId inside it.",
          },
          {
            question:
              "What does MVC mean, and which parts does a backend API use?",
            answer:
              "MVC is Model-View-Controller: models handle data and rules, views render the UI, and controllers take requests and coordinate. A JSON API has no server-rendered views, so you mostly use models and controllers, plus routes. The JSON response is effectively the view.",
          },
          {
            question:
              "What does a typical Express project folder structure look like?",
            answer:
              "A common layout is src/ with routes/, controllers/, models/, middleware/ and utils/, plus app.js and server.js. Each folder has one job, so a new person knows where to look. The exact names matter less than being consistent.",
          },
          {
            question:
              "Why split the code into app.js and server.js?",
            answer:
              "app.js creates and configures the Express app (middleware, routers, error handler) and exports it. server.js imports it and calls listen, and loads environment variables and connects to the database. The split lets tests import the app and send requests with Supertest without opening a port.",
          },
          {
            question:
              "Where should business logic live, in the controller or elsewhere?",
            answer:
              "Keep controllers thin: read input, call other code, send the response. Rules about the data belong in the model or a separate service module, so several controllers and tests can reuse them without needing req and res.",
          },
          {
            question:
              "How do you write an async controller that uses a database?",
            answer:
              "Declare the handler async and await the database call: exports.getUsers = async (req, res) => { const users = await User.find(); res.json({ status: 'success', data: { users } }); }. In Express 5 a rejected promise reaches the error handler automatically. In Express 4 you use try/catch and call next(err).",
          },
          {
            question:
              "How do you handle a controller looking up a document that doesn't exist?",
            answer:
              "Check the result and respond with 404 instead of continuing with null: const user = await User.findById(req.params.id); if (!user) return next(new AppError('No user found with that ID', 404)). The return stops the success code from running.",
          },
        ],
      },
      {
        slug: "middleware",
        name: "Express Middleware",
        description:
          "What middleware is, how next() and ordering work, the kinds of middleware, and how to write your own, including middleware that takes arguments.",
        cards: [
          {
            question:
              "What is middleware in Express?",
            answer:
              "Middleware is a function with the signature (req, res, next) that runs between the incoming request and the final response. It can change req and res, end the request by responding, or call next() to pass control on. Typical uses are parsing bodies, logging and authentication.",
          },
          {
            question:
              "How does a request move through the middleware stack?",
            answer:
              "Every middleware and route is registered in order. A request enters at the top, and each function either responds or calls next() to hand the same req and res to the next one. If nothing responds, Express sends a 404. Example: logger, body parser, auth check, route handler.",
          },
          {
            question:
              "What does next() do, and what happens if you forget to call it?",
            answer:
              "next() hands control to the next middleware or route handler. If a middleware neither responds nor calls next(), the request hangs. Calling next(err) with an argument skips straight to the error-handling middleware.",
          },
          {
            question:
              "How do you add middleware to the app, and how do you scope it?",
            answer:
              "app.use(fn) runs it on every request, and app.use('/api', fn) only for paths starting with /api. You can also put it before a single route handler, router.get('/me', protect, getMe), or on a router with router.use(fn). Use the narrowest scope that fits.",
          },
          {
            question:
              "Why does the order of middleware matter?",
            answer:
              "Express runs middleware in the order it is registered, so anything a function depends on must come first. For example, express.json() must be registered before the routes, or req.body is undefined. A route registered before your auth middleware is public by accident.",
          },
          {
            question:
              "What are the types of middleware in Express?",
            answer:
              "Application-level middleware is registered with app.use. Router-level middleware is registered on an express.Router. Built-in middleware ships with Express, like express.json and express.static. Third-party middleware comes from npm, like morgan, helmet and cors. Error-handling middleware takes four arguments.",
          },
          {
            question:
              "How do you write a custom middleware function?",
            answer:
              "Write a function with (req, res, next), do the work and call next(). Example: const requestTime = (req, res, next) => { req.requestTime = new Date().toISOString(); next(); }; app.use(requestTime). It's common to attach computed values to req so that later middleware and handlers can use them, as authentication does with req.user.",
          },
          {
            question:
              "Can a middleware end the request without calling next()?",
            answer:
              "Yes, and that is how guards work. An auth middleware that finds no valid token can respond right away, for example res.status(401).json({ message: 'Not logged in' }), and the route handler never runs. Make sure every path either responds or calls next.",
          },
          {
            question:
              "How do you make a middleware that takes arguments, like restrictTo('admin')?",
            answer:
              "Middleware must have the (req, res, next) signature, so write a function that takes the arguments and returns the middleware: const restrictTo = (...roles) => (req, res, next) => { if (!roles.includes(req.user.role)) return next(new AppError('Forbidden', 403)); next(); }. Use it as router.delete('/:id', restrictTo('admin'), remove).",
          },
          {
            question:
              "How do you run middleware only in certain environments?",
            answer:
              "Check process.env.NODE_ENV when registering it: if (process.env.NODE_ENV === 'development') { app.use(morgan('dev')); }. This keeps noisy request logging out of production while keeping it for local work.",
          },
          {
            question:
              "What is a sensible order for the global middleware stack in an API?",
            answer:
              "Security headers (helmet), logging, rate limiter, body parser, sanitization, your routers, then the 404 handler, and last the global error handler. Security and parsing come first so every route benefits. The error pieces come last because they only apply to requests nothing else handled.",
          },
          {
            question:
              "How do async functions behave as middleware?",
            answer:
              "In Express 5, an async middleware or handler that throws or rejects is caught and sent to the error-handling middleware automatically. In Express 4 it wasn't: the request would hang, so you had to catch the error and call next(err), or wrap the function in a helper. Either way, await your async work before sending the response.",
          },
          {
            question:
              "What's the difference between app.use() and app.get() for middleware?",
            answer:
              "app.use(path, fn) matches any HTTP method and matches the path as a prefix, so '/api' also matches /api/users. app.get(path, fn) matches only GET requests and the exact path. Use app.use for cross-cutting middleware like parsers, loggers and router mounting, and the method-specific functions for endpoints.",
          },
        ],
      },
      {
        slug: "error-handling",
        name: "Error Handling in Express",
        description:
          "Global error middleware, AppError, async errors in Express 4 and 5, 404 handlers, operational vs programming errors, and dev vs production responses.",
        cards: [
          {
            question:
              "How does Express handle an error you throw inside a route handler?",
            answer:
              "Express catches errors thrown synchronously in a handler and passes them to the error-handling middleware. If you have none, its built-in default handler responds with a 500 and, outside production, a stack trace. To send an error from async code, call next(err). Express then skips all normal middleware until it reaches an error handler.",
          },
          {
            question:
              "What is error-handling middleware and how does Express recognize it?",
            answer:
              "It's a middleware function with four parameters: (err, req, res, next). Express recognizes it by those four parameters, so you must declare all four even if you don't use next. Register it after all routes: app.use((err, req, res, next) => { res.status(err.statusCode || 500).json({ message: err.message }); }).",
          },
          {
            question:
              "Why use one global error handler instead of handling errors in each controller?",
            answer:
              "A global handler keeps error formatting in one place, so every error has the same shape and status logic. Controllers stay focused on the happy path and just call next(err) or throw. It's also the one place to log errors and hide details in production.",
          },
          {
            question:
              "What's the difference between operational errors and programming errors?",
            answer:
              "Operational errors are expected problems the app should handle: invalid user input, a resource not found, a failed call to another service. Programming errors are bugs, like reading a property of undefined. Send a helpful message for operational errors, and log bugs and send a generic 500 so internals don't leak.",
          },
          {
            question:
              "What is an AppError class, and why create one?",
            answer:
              "AppError is a custom subclass of Error for expected errors, carrying a message, a statusCode and an isOperational flag: class AppError extends Error { constructor(message, statusCode) { super(message); this.statusCode = statusCode; this.isOperational = true; } }. The error handler can then tell your deliberate errors from unexpected bugs.",
          },
          {
            question:
              "How do you create and send an AppError from a handler?",
            answer:
              "Create it and pass it to next, with a return so the function stops: if (!tour) return next(new AppError('No tour found with that ID', 404)). The global handler then reads statusCode and sends the response. In Express 5, throwing it inside an async handler also works, since the rejection is forwarded automatically.",
          },
          {
            question:
              "Why do you need to return after calling next(err)?",
            answer:
              "next() does not stop your function; code after it keeps running. Without a return, the handler goes on to send its normal success response after the error was already forwarded, and Express throws \"Cannot set headers after they are sent to the client\". Writing return next(err) ends the function at the same time as forwarding the error.",
          },
          {
            question:
              "What is catchAsync, and do you still need it?",
            answer:
              "catchAsync is a wrapper that removes try/catch from async handlers in Express 4, where rejected promises weren't forwarded: const catchAsync = fn => (req, res, next) => fn(req, res, next).catch(next). In Express 5 this happens automatically, so you don't need it, but you'll still see it in older code.",
          },
          {
            question:
              "Does wrapping a handler in try/catch with res.status(500).json({ message: error.message }) make a good error strategy?",
            answer:
              "It stops the crash, but it repeats the same block in every handler, always answers 500 even for bad input or a missing record, and can leak internal details through error.message. Better to let errors reach a global handler and use AppError for expected cases.",
          },
          {
            question:
              "How do you handle requests to routes that don't exist?",
            answer:
              "Add a catch-all middleware after all your routers that creates a 404 error and forwards it: app.use((req, res, next) => next(new AppError(`Can't find ${req.originalUrl} on this server`, 404))). It must come last, because only requests nothing else handled should reach it. Note that app.all('*', ...) from older tutorials throws in Express 5.",
          },
          {
            question:
              "How should the global error handler behave differently in development and production?",
            answer:
              "Check process.env.NODE_ENV. In development, send everything useful for debugging, including err.stack. In production, send a safe message only: for operational errors use the error's own message and status, and for bugs log them and send a generic 500. This keeps internals away from users.",
          },
          {
            question:
              "What default values should the error handler use?",
            answer:
              "Errors from libraries and bugs don't have your fields, so default them: err.statusCode = err.statusCode || 500 and err.status = err.status || 'error'. That way any error, whether an AppError, a TypeError or a database error, produces a valid response.",
          },
          {
            question:
              "How do you turn Mongoose errors into friendly API responses?",
            answer:
              "In the error handler, detect the known error types and turn each into an AppError with a 400. A CastError (invalid id), a duplicate key error (code 11000) and a ValidationError each get a clean message. The user then sees a readable message instead of a raw database error.",
          },
          {
            question:
              "What's a gotcha when copying an error object in the handler to convert it?",
            answer:
              "Spreading an error, like const error = { ...err }, copies only its own enumerable properties. Properties like message and name are not copied, so a check like error.name === 'CastError' fails. Check err.name on the original error, or build the AppError directly from err.",
          },
          {
            question:
              "How do you read the duplicate value from a MongoDB duplicate key error?",
            answer:
              "Read it from the error's keyValue property, which holds the field and value, for example { email: 'a@b.com' }. Some tutorials pull it out of err.errmsg with a regex, but keyValue is more reliable. Then respond with a 400 such as `Duplicate value for email: a@b.com. Please use another value.`",
          },
          {
            question:
              "What should happen if the error handler runs after the response has started?",
            answer:
              "If res.headersSent is true, you can't send a new response, so pass the error on to Express's default handler by calling next(err). Writing if (res.headersSent) return next(err) at the top of a custom handler avoids a second \"headers already sent\" error.",
          },
          {
            question:
              "Which status code should failed authentication errors use?",
            answer:
              "Use 401 Unauthorized when the user isn't authenticated or their token is invalid or expired, and 403 Forbidden when they are logged in but not allowed. With jsonwebtoken, a bad token throws JsonWebTokenError and an old one throws TokenExpiredError. Convert both to an AppError with 401 in the error handler, or the client sees a confusing 500.",
          },
          {
            question:
              "What's the difference between the status 'fail' and 'error' in the error response?",
            answer:
              "In the JSend style, 'fail' means the client caused the problem (a 4xx), such as invalid input or a missing resource. 'error' means the server caused it (a 5xx). AppError sets it from the status code, so clients can tell a request they should fix from a server fault they can only retry later.",
          },
          {
            question:
              "What's the benefit of centralizing error handling?",
            answer:
              "It gives one consistent response format, removes duplicated try/catch code and keeps control flow separate from error formatting. It also gives you one place to separate operational errors from bugs, to log, and to hide details in production. Adding monitoring (Sentry, or a logger) later means changing one function.",
          },
        ],
      },
      {
        slug: "authentication-in-express",
        name: "Authentication in Express",
        description:
          "Implementing signup, login, JWT-protected routes, cookies, password updates and the forgot and reset password flow in an Express API.",
        cards: [
          {
            question:
              "Why put signup and login in an auth controller instead of the user controller?",
            answer:
              "The user controller does CRUD on the user resource. Signup, login and password reset are actions, not resources, so they go in an auth controller and router, at paths like /signup and /login, mostly with POST. It also lets you protect the user CRUD routes differently from the public auth routes.",
          },
          {
            question:
              "What is the mass assignment risk in a signup handler, and how do you prevent it?",
            answer:
              "If you pass req.body straight into User.create(req.body), a client can send extra fields like role: 'admin' and promote themselves. Pick only the allowed fields: User.create({ name: req.body.name, email: req.body.email, password: req.body.password }). The same rule applies to update handlers.",
          },
          {
            question:
              "How do you implement signup with JWT in Express?",
            answer:
              "Create the user with only the allowed fields, hash the password (usually in a model hook), sign a token and respond with 201: const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '90d' }); res.status(201).json({ token, data: { user } }). Never return the password.",
          },
          {
            question:
              "What goes in the JWT payload, and what does jwt.sign need?",
            answer:
              "jwt.sign(payload, secret, options) needs a payload, a secret key and options like expiresIn. Keep the payload small and not secret: the user's id is enough, since the payload is only base64-encoded, not encrypted. The library adds iat (issued at) and exp. Keep the secret long and random in an environment variable, and never commit it.",
          },
          {
            question:
              "How does a login handler work, and why is its error message vague?",
            answer:
              "Check that email and password were sent, find the user by email, and compare the password with the stored hash using bcrypt. If the user doesn't exist or the password is wrong, return the same 401 'Incorrect email or password'. A specific message would tell attackers which emails are registered. On success, sign and send a JWT.",
          },
          {
            question:
              "What does the protect middleware do, step by step?",
            answer:
              "It blocks access unless the request has a valid token for a current user. 1) Read the token from the Authorization: Bearer header or a cookie, 401 if missing. 2) Verify it with jwt.verify, 401 if invalid. 3) Check the user still exists. 4) Check they didn't change their password after the token was issued. 5) Set req.user and call next().",
          },
          {
            question:
              "Why check that the user still exists and hasn't changed their password after the token was issued?",
            answer:
              "A JWT stays valid until it expires, even if things changed on the server. A deleted user's old token would still pass, and a token stolen before a password change should stop working. So protect reloads the user and rejects tokens issued before the password change.",
          },
          {
            question:
              "How does the client send the JWT, and how do you read it?",
            answer:
              "The common way is the Authorization header: Authorization: Bearer <token>. In Express, read req.headers.authorization, check it starts with 'Bearer', and split off the token. Node lowercases header names, so use req.headers.authorization. Alternatively, send the token in a cookie and read req.cookies.jwt, which needs the cookie-parser middleware.",
          },
          {
            question:
              "How do you send the JWT in a cookie instead of the JSON body?",
            answer:
              "Use res.cookie: res.cookie('jwt', token, { expires: new Date(Date.now() + days * 24 * 60 * 60 * 1000), httpOnly: true, secure: process.env.NODE_ENV === 'production' }). httpOnly stops page JavaScript from reading the cookie, which limits XSS damage. secure sends it only over HTTPS.",
          },
          {
            question:
              "How do you read cookies in Express, and how do you log out when using cookies?",
            answer:
              "Add the cookie-parser middleware, then read req.cookies.jwt. Since client JavaScript can't remove an httpOnly cookie, logout is a server route that clears it with res.clearCookie('jwt'). Because JWTs can't easily be revoked, keep their expiry short.",
          },
          {
            question:
              "How does a logged-in user change their own password?",
            answer:
              "Use a protected route, such as PATCH /updateMyPassword, that asks for the current password and the new one. Compare the current password with bcrypt, then set the new one and call save(), not findByIdAndUpdate, so the hashing hook runs. Then issue a new JWT.",
          },
          {
            question:
              "How does a forgot-password flow work?",
            answer:
              "Two steps. 1) POST /forgotPassword with an email: generate a random reset token, store a hash of it and a short expiry on the user, and email a link with the plain token. 2) PATCH /resetPassword/:token with the new password: hash the token, find the user with that hash and an unexpired time, set the password and clear the token fields.",
          },
          {
            question:
              "Why is the reset token stored hashed, and how is it generated?",
            answer:
              "Generate it with crypto.randomBytes(32).toString('hex'), store only its hash in the database, and email the plain token. If the database leaks, the attacker has hashes they can't use as links. When the user clicks the link, hash the token from the URL and look up that hash.",
          },
          {
            question:
              "What conditions must hold to accept a password reset?",
            answer:
              "The user must exist with a matching hashed token, and the token must not be expired: User.findOne({ passwordResetToken: hashed, passwordResetExpires: { $gt: Date.now() } }). If not, respond with 400. After setting the new password, clear the token fields so the link is single-use.",
          },
          {
            question:
              "How do you send the reset email, and what if sending fails?",
            answer:
              "Use Nodemailer: create a transporter with your SMTP settings and call transporter.sendMail with from, to, subject and text. In development use a test inbox like Mailtrap. If sending fails, clear the reset token and expiry on the user and respond with an error.",
          },
          {
            question:
              "How should the forgot-password response avoid revealing which emails are registered?",
            answer:
              "Return the same success message whether or not the email exists, like 'If that email is registered, a reset link has been sent'. A 404 for unknown emails would let an attacker test which addresses have accounts. Adding rate limiting to the route helps too.",
          },
          {
            question:
              "How should you build the reset URL in the email?",
            answer:
              "Course code often builds it from req.protocol and req.get('host'). The Host header comes from the client, so an attacker can send a forged one and make the email link to their site (host header injection). Build the link from a configured base URL in an environment variable instead, such as `${process.env.APP_URL}/reset-password/${token}`.",
          },
          {
            question:
              "Should the request wait for the email to be sent?",
            answer:
              "For a reset email, yes, because you want to tell the user if it failed and roll back the token. For non-critical emails like a welcome email, don't wait: call the send function without awaiting, and add .catch so a failure is logged and doesn't crash the app.",
          },
        ],
      },
      {
        slug: "authorization-and-route-protection",
        name: "Authorization and Route Protection",
        description:
          "Protecting routes with middleware, restricting by role, checking ownership, and the Express 401 vs 403 split.",
        cards: [
          {
            question:
              "What's the difference between authentication and authorization, and how do they map to Express middleware?",
            answer:
              "Authentication is proving who the user is; authorization is deciding what they may do. In Express these are usually two middleware: protect (verifies the token and sets req.user) and restrictTo (checks the role). They run in that order. Failing authentication gives 401, failing authorization gives 403.",
          },
          {
            question:
              "How would you implement role-based access with a restrictTo middleware?",
            answer:
              "Store a role on the user, then write a function that takes the allowed roles and returns middleware: const restrictTo = (...roles) => (req, res, next) => { if (!roles.includes(req.user.role)) return next(new AppError('No permission', 403)); next(); }. Use it after protect: router.delete('/:id', protect, restrictTo('admin'), deleteTour).",
          },
          {
            question:
              "Why does restrictTo need to be a wrapper function?",
            answer:
              "Express calls middleware with exactly (req, res, next), so there's no way to pass a list of roles in. The wrapper function receives the roles, then returns the real middleware, which keeps them available through a closure. It is the same pattern used for configurable middleware like express-rate-limit or a validation middleware that takes a schema.",
          },
          {
            question:
              "How do you protect a whole group of routes at once?",
            answer:
              "Use router.use(protect). Middleware runs in order, so every route defined after that line requires a logged-in user, while routes above it stay public. Put login and signup first, then router.use(protect), then the rest.",
          },
          {
            question:
              "How would you decide which routes of a resource should be public?",
            answer:
              "Think about who needs each operation. Reading a public catalog is often open to everyone. Creating, updating and deleting need protect plus a role or ownership check. Personal data, like a user's own orders, needs protect and a check that the data belongs to them.",
          },
          {
            question:
              "Why are role checks not enough for user-owned resources?",
            answer:
              "A role says what kind of user someone is, not which records are theirs. If any logged-in user can PATCH /reviews/:id, user A can edit user B's review. Also compare the document's owner id with req.user.id and return 403 unless they match or the user is an admin. Skipping this is a broken access control bug.",
          },
          {
            question:
              "How would you express \"users can post reviews, but admins and the author can edit or delete them\"?",
            answer:
              "Combine middleware per route. For creation: protect, restrictTo('user'), then the create handler. For update and delete: protect, an ownership check that allows the author or an admin, then the handler. Put the rule next to the route so it's visible, and keep the check in a reusable middleware, rather than repeating it in each controller.",
          },
          {
            question:
              "Why must the role come from the server and not the client?",
            answer:
              "Anything in req.body, params or headers can be forged by the client. A role should be read from the database record or from a signed token created by your server, never from a request field. This is also why signup and profile-update handlers must filter fields: otherwise a user could send role: 'admin' and promote themselves.",
          },
          {
            question:
              "How do you stop a user from updating restricted fields in a \"update me\" route?",
            answer:
              "Pick only the allowed fields from req.body before updating: const filtered = pick(req.body, ['name', 'email']); await User.findByIdAndUpdate(req.user.id, filtered, { new: true, runValidators: true }). Using req.user.id means they can only edit themselves, and picking fields means they can't change their role.",
          },
          {
            question:
              "Where do you put the authorization rule: in the route file or inside the controller?",
            answer:
              "Put rules that depend only on the role in the route file as middleware, so access rules sit next to the path. Put checks that need the data, like ownership, in a middleware that loads the record or in the controller. Either way, deny by default.",
          },
          {
            question:
              "How do you make sure a newly added route isn't accidentally left public?",
            answer:
              "Apply protection at the router level so a new route inherits it: put router.use(protect) near the top of the router and list the public routes above it deliberately. This is safer than adding protect to each route by hand, where one is easy to forget. Tests that call each route without a token and expect 401 also catch mistakes.",
          },
          {
            question:
              "What happens to the req.user object after protect runs, and why is it useful?",
            answer:
              "protect attaches the loaded user to req.user, so later middleware and handlers can read the current user's id and role without another lookup. Example: Review.create({ ...fields, user: req.user.id }) takes the author from the token, not the body, so nobody can post as someone else.",
          },
        ],
      },
      {
        slug: "reusable-handlers-and-nested-resources",
        name: "Handler Factories, Nested Routes and the /me Pattern",
        description:
          "Writing reusable CRUD handlers, nesting resources like /tours/:id/reviews, the /me endpoint, and soft-deleting the current user.",
        cards: [
          {
            question:
              "What is a handler factory, and what problem does it solve?",
            answer:
              "A handler factory is a function that takes a model and returns a ready-made Express handler. CRUD controllers repeat for every resource, so instead of writing getAllUsers, getAllTours and so on, you write getAll(Model) once. Example: exports.deleteOne = Model => async (req, res, next) => { const doc = await Model.findByIdAndDelete(req.params.id); if (!doc) return next(new AppError('Not found', 404)); res.status(204).send(); }.",
          },
          {
            question:
              "Which handlers are usually generated by factories?",
            answer:
              "The five standard CRUD operations: createOne, getOne, getAll, updateOne and deleteOne. Each controller then becomes one line, like exports.deleteTour = factory.deleteOne(Tour). Custom logic stays in hand-written handlers. A factory should cover the repeated 80%, not become a configuration language that is harder to read than the code it replaces.",
          },
          {
            question:
              "How does a generic getOne handle models that need populate?",
            answer:
              "Give the factory an optional second argument with populate options and apply it only when provided: let query = Model.findById(req.params.id); if (popOptions) query = query.populate(popOptions); const doc = await query. A Mongoose query only runs when awaited, so you can add populate conditionally.",
          },
          {
            question:
              "How does a generic getAll support filtering, sorting and pagination?",
            answer:
              "The factory builds a query from req.query using a helper class that chains filter(), sort(), limitFields() and paginate() on Model.find(). Every resource then gets the same query-string features. Cap the page size so a client can't request millions of documents.",
          },
          {
            question:
              "Why would you move query-string handling into a reusable class, and how does method chaining work in it?",
            answer:
              "Filtering, sorting and pagination are the same for every resource, so a class keeps them out of controllers. It takes a query and the query string, and each method changes the query and returns this, so calls chain: new APIFeatures(Tour.find(), req.query).filter().sort().paginate().",
          },
          {
            question:
              "Why shouldn't a reusable query helper execute the query itself?",
            answer:
              "If it awaited the query inside, callers couldn't add their own conditions first, like a nested route filter. Leaving the query unexecuted keeps the helper generic: it only builds the query, and the controller decides when to await it.",
          },
          {
            question:
              "What are nested routes, and why would you use them?",
            answer:
              "A nested route puts a parent-child relationship in the URL, like GET /tours/:tourId/reviews for the reviews of one tour. It shows the relationship clearly and gives the handler the parent's id from the path. Keep nesting to one or two levels.",
          },
          {
            question:
              "How do you implement nested routes in Express without duplicating handlers?",
            answer:
              "Mount the child router under the parent path: tourRouter.use('/:tourId/reviews', reviewRouter). Create the child router with express.Router({ mergeParams: true }) so it can see req.params.tourId. The same review handlers then serve both /reviews and /tours/:tourId/reviews.",
          },
          {
            question:
              "How do you make a getAll handler work for both /reviews and /tours/:tourId/reviews?",
            answer:
              "Build a filter from the params before querying: const filter = req.params.tourId ? { tour: req.params.tourId } : {}; const docs = await Model.find(filter). With a tourId the results are limited to that tour, and otherwise you get all reviews.",
          },
          {
            question:
              "How do you set the parent id when creating a nested resource?",
            answer:
              "Take it from the URL and the logged-in user, not the body. A small middleware before the create handler does it: if (!req.body.tour) req.body.tour = req.params.tourId; req.body.user = req.user.id; next(). Setting the author from req.user stops a client posting as someone else.",
          },
          {
            question:
              "What is the /me pattern, and how do you implement it with a generic getOne?",
            answer:
              "/me lets a logged-in user read their own record without sending an id. Add a middleware that sets req.params.id = req.user.id, then reuse the existing handler: router.get('/me', protect, getMe, getUser). Register it before '/:id', or 'me' will be treated as an id.",
          },
          {
            question:
              "Why is the /me pattern safer than GET /users/:id for self-service?",
            answer:
              "The id comes from the verified token, not from anything the client types. A user can't view or edit someone else by changing a number in the URL, which is the typical insecure direct object reference bug. For routes like PATCH /me and DELETE /me you get the same benefit. You still need role or ownership checks on /users/:id for admin access.",
          },
          {
            question:
              "How do you implement a \"delete my account\" endpoint as a soft delete?",
            answer:
              "Mark the user inactive instead of removing the document: await User.findByIdAndUpdate(req.user.id, { active: false }); res.status(204).send(). A soft delete keeps the data and lets you restore the account, but queries that list users must then exclude inactive ones.",
          },
          {
            question:
              "Is DELETE the right method for a soft delete, given the document still exists?",
            answer:
              "Yes. HTTP methods describe what the client is asking for, not how the server stores the data. From the client's side the account is gone, so DELETE /me fits and 204 is the right response. Whether the server uses a hard delete or a flag is an implementation detail.",
          },
          {
            question:
              "When should you not use a handler factory?",
            answer:
              "When a resource's logic differs enough that you'd keep adding flags and special cases to the factory: custom validation, side effects like sending email, or several models in one request. Write a plain controller instead. A factory with many options is harder to read than a few separate functions.",
          },
        ],
      },
      {
        slug: "security-middleware",
        name: "Security Middleware in Express",
        description:
          "Hardening an Express API with helmet, rate limiting, body size limits, input sanitizing and validation, hpp and CORS, and what changed with Express 5.",
        cards: [
          {
            question:
              "What does helmet do, and where do you put it?",
            answer:
              "helmet is middleware that sets security-related HTTP response headers, such as Content-Security-Policy and X-Content-Type-Options. They reduce risks like clickjacking and some XSS. Add app.use(helmet()) at the top of the stack so every response gets the headers. It's a baseline, not a full defense.",
          },
          {
            question:
              "How do you add rate limiting to an Express API?",
            answer:
              "Use express-rate-limit: const limiter = rateLimit({ windowMs: 60 * 60 * 1000, limit: 100 }); app.use('/api', limiter). It counts requests per client IP, and once the limit is exceeded it responds with 429 Too Many Requests. Use a stricter limiter on login routes to slow brute-force attacks.",
          },
          {
            question:
              "What's a common mistake when rate limiting behind a proxy or load balancer?",
            answer:
              "Every request appears to come from the proxy's IP, so all users share one counter and get blocked together. Fix it with app.set('trust proxy', 1) so Express uses the real client address. Set the number of proxies correctly, because trusting too much lets clients fake their IP.",
          },
          {
            question:
              "How do you limit the size of the request body, and why?",
            answer:
              "Pass a limit option to the parser: app.use(express.json({ limit: '10kb' })). Larger bodies are rejected with 413. Without a limit, an attacker can send huge payloads that waste memory and CPU.",
          },
          {
            question:
              "What does data sanitization mean, and where does it go in the middleware order?",
            answer:
              "Sanitization cleans incoming data so it can't attack the app or database, for example by escaping HTML or stripping $ operators. It runs after the body parser and before the routes. It complements, but doesn't replace, validating input against a schema.",
          },
          {
            question:
              "How do you defend an Express and MongoDB app against NoSQL injection?",
            answer:
              "Never pass raw request input into a query. An attacker can send {\"email\": {\"$gt\": \"\"}, \"password\": \"x\"} so the query matches any user. Defenses: validate that fields are strings (a schema validator like Zod or Joi), and use Mongoose's sanitizeFilter option, which wraps operator objects in $eq.",
          },
          {
            question:
              "How do you defend against XSS in an Express API?",
            answer:
              "Escape output when rendering instead of mangling input, and sanitize HTML only where you accept it, with a maintained library like sanitize-html or DOMPurify. Also set a Content-Security-Policy through helmet and keep auth cookies httpOnly. The old xss-clean package is deprecated, so avoid it.",
          },
          {
            question:
              "What is HTTP parameter pollution, and what does hpp do?",
            answer:
              "Parameter pollution is when a request repeats a query parameter, like ?sort=price&sort=name. Express turns it into an array, which can break code that expects a string. The hpp middleware keeps only the last value, and hpp({ whitelist: ['price'] }) lets chosen names stay arrays.",
          },
          {
            question:
              "How do you enable CORS in an Express API?",
            answer:
              "Install the cors package and add it before your routes: app.use(cors({ origin: 'https://myapp.com', credentials: true })). It adds the headers that tell browsers which other origins may call the API. CORS is enforced by the browser, so it doesn't protect the API from tools like curl.",
          },
          {
            question:
              "Why validate input in Express, and how would you do it?",
            answer:
              "The client can send anything, including wrong types and extra fields, so validate req.body, req.query and req.params before using them. Use a schema library like Zod, Joi or express-validator in a middleware before the controller, and return 400 with the errors on failure.",
          },
          {
            question:
              "How do you hide that your server runs Express?",
            answer:
              "Express sends an X-Powered-By: Express header by default. helmet removes it, or you can call app.disable('x-powered-by'). It is a small step that makes fingerprinting slightly harder, since it doesn't fix any real vulnerability; the main defense is keeping dependencies patched.",
          },
          {
            question:
              "In what order would you register security middleware in an API?",
            answer:
              "helmet first, so every response gets its headers; then the rate limiter; then the body parser with a size limit; then sanitizing and validation; then hpp; then the routers. The 404 and error handlers come last.",
          },
          {
            question:
              "You need validation for a new endpoint, but the codebase already uses a validation library. How do you choose?",
            answer:
              "Follow what the codebase already uses. Consistency beats a \"better\" library: the team already knows it and the error format matches. For a brand-new project, a schema library like Zod is a good choice, since it also gives you TypeScript types.",
          },
        ],
      },
      {
        slug: "fixing-broken-express-handlers",
        name: "Fixing Broken Express Handlers",
        description:
          "Scenario questions about buggy Express handlers: wrong status codes, unsafe input, mass assignment, bad JSON, headers already sent and requests that hang.",
        cards: [
          {
            question:
              "GET /users/:id returns 200 with null when the user doesn't exist. How do you fix it?",
            answer:
              "Return 404 when the lookup finds nothing, and return early so the success code doesn't run: const user = await User.findById(req.params.id); if (!user) return res.status(404).json({ error: 'User not found' }); res.json(user). A list endpoint with no matches is different: it returns 200 with an empty array.",
          },
          {
            question:
              "You're adding POST /tasks. How do you validate the request and return the right creation response?",
            answer:
              "Validate the body, return 400 if it fails, create the record and answer 201 Created. With Zod: const parsed = taskSchema.safeParse(req.body); if (!parsed.success) return res.status(400).json({ error: parsed.error.flatten() }); const task = await Task.create(parsed.data); res.status(201).json(task). Use parsed.data, not req.body, so unknown fields are dropped.",
          },
          {
            question:
              "How do you safely parse page and limit for GET /products?page=2&limit=20?",
            answer:
              "Query values are strings the client controls, so convert them, set defaults and clamp them: const page = Math.max(parseInt(req.query.page, 10) || 1, 1); const limit = Math.min(Math.max(parseInt(req.query.limit, 10) || 20, 1), 100); const skip = (page - 1) * limit. This keeps NaN, negatives and huge limits away from the database.",
          },
          {
            question:
              "A PATCH /users/:id endpoint spreads req.body into the database update. How do you make it safe?",
            answer:
              "That is mass assignment: a client can send role: 'admin' and have it saved. Build the update only from allowed fields: const updates = { name: req.body.name, bio: req.body.bio }; await User.findByIdAndUpdate(req.params.id, updates, { runValidators: true }). Also check that req.user is that user or an admin.",
          },
          {
            question:
              "An Express route sometimes throws \"Cannot set headers after they are sent\". How do you debug and fix it?",
            answer:
              "It means the code tried to send a second response to the same request. Look for a missing return after res.json(), calling next() and also responding, or sending in the try block and again in the catch. Make sure every path responds exactly once, usually with return res.json(...) or return next(err).",
          },
          {
            question:
              "One request to an Express app stays pending forever with no response. What do you check?",
            answer:
              "Something never responds and never calls next(). Check for a route or middleware branch that does neither, like an if with no else. In Express 4, also check for an async handler that threw without being caught. Finally, look for an awaited call to a database or API that never finishes, and add timeouts.",
          },
        ],
      },
    ],
  },
  {
    slug: "fullstack",
    name: "Full-Stack Development",
    description:
      "How full-stack apps fit together: request flow and architecture, auth and security end to end, rendering and performance, deployment and DevOps, debugging across layers, and behavioral questions.",
    sets: [
      {
        slug: "architecture-and-request-flow",
        name: "Full-Stack Architecture and Request Flow",
        description:
          "How the layers of a full-stack app fit together: request flow, layering and MVC, database CRUD, pagination, validation, API contracts, CORS, server state, WebSockets and debugging across layers.",
        cards: [
          {
            question:
              "What is full-stack development, and what does each layer do?",
            answer:
              "Full-stack development means building both the frontend and the backend, and taking a feature from the UI through the API to the database. The browser runs the UI, and the server handles business logic, the database and the API. Validation and permissions must be enforced on the server, because the browser can't be trusted.",
          },
          {
            question:
              "Walk me through what happens when a user clicks a button in a React app that loads data from an Express API.",
            answer:
              "The click handler sends a fetch request to the Express API. Middleware runs, then the route handler queries the database and returns JSON. The component saves it in state and React re-renders. Gotcha: fetch doesn't reject on a 404 or 500, so check res.ok.",
          },
          {
            question:
              "What is MVC, and how do you structure a full-stack app so each layer has one job?",
            answer:
              "MVC splits an app into Model (data and rules), View (what the user sees) and Controller (takes input and connects the two). In React and Express, React is the view, and on the server a route calls a controller, which calls a service that talks to the database. That way you can change or test each layer on its own.",
          },
          {
            question:
              "How would you connect a Node API to a database and implement CRUD?",
            answer:
              "Keep the connection string in an environment variable, create one shared connection pool at startup and expose each operation as a route: POST inserts, GET selects, PATCH updates and DELETE deletes. Use placeholders like pool.query('SELECT * FROM tasks WHERE id = $1', [id]) so input can't inject SQL.",
          },
          {
            question:
              "How would you implement pagination end to end, from the UI to the database?",
            answer:
              "The client sends page and limit params, like /items?page=2&limit=20. The server validates them and queries one slice with ORDER BY id LIMIT 20 OFFSET 20. It returns the items plus the total, so the UI can draw page buttons.",
          },
          {
            question:
              "Where should you validate input in a full-stack app, and how do you report errors?",
            answer:
              "Validate in both places. Client-side validation gives fast feedback, but anyone can bypass it, so the server must validate every request. The server returns a 400 with a message per field, and the client shows those next to the inputs.",
          },
          {
            question:
              "How do you keep the frontend and backend in sync as an API changes?",
            answer:
              "Treat the API as a contract: agree on routes, request and response shapes and status codes up front, and write them down, for example as an OpenAPI spec. Share TypeScript types so a breaking change fails at compile time. Prefer adding fields over renaming them, and version the API (/v2) when you must break it.",
          },
          {
            question:
              "Why do you get CORS errors between a React dev server and an Express API, and how do you handle them?",
            answer:
              "Browsers block a page from reading responses from another origin, and localhost:5173 and localhost:3000 differ by port. The server has to opt in with CORS headers, in Express with the cors package and a list of allowed origins. In development, a proxy like Vite's server.proxy also avoids it.",
          },
          {
            question:
              "What's the difference between client state and server state in a React app?",
            answer:
              "Client state belongs to the UI, like whether a modal is open or what's typed in a form. Server state is a copy of data owned by the backend, which can go stale and needs loading, caching and refetching. Use useState for client state and a library like TanStack Query for server state.",
          },
          {
            question:
              "What is a WebSocket, and when would you use it instead of regular HTTP?",
            answer:
              "HTTP is request and response, so the client always starts. A WebSocket keeps one connection open so both sides can send messages at any time. Use it for chat or live notifications, and plain HTTP for normal CRUD.",
          },
          {
            question:
              "What are the most common challenges in building full-stack applications?",
            answer:
              "Most problems sit at the boundary between layers. Common ones are keeping the frontend and backend in sync, authentication, CORS and environment config, and differences between local and production. Defining the API contract early and validating on the server helps.",
          },
          {
            question:
              "How do you debug an issue that appears somewhere between the frontend and the backend?",
            answer:
              "First isolate which side is wrong. Check the request and response in the browser Network tab, then send the same request with Postman or curl. If it fails there, the bug is in the backend, so read the logs. If it works, the frontend is sending or handling something wrong.",
          },
        ],
      },
      {
        slug: "authentication-and-security",
        name: "Authentication and Security Across the Stack",
        description:
          "Authentication and security end to end: auth flow, password hashing, JWT vs sessions, token storage, authorization, securing an API, and defending against XSS, SQL injection and CSRF.",
        cards: [
          {
            question:
              "What's the difference between authentication and authorization, and how do you secure an API with both?",
            answer:
              "Authentication answers who you are, and authorization answers what you're allowed to do. Secure an API with middleware that verifies the token or session on every protected route, plus checks on roles and ownership. Return 401 if not logged in and 403 if not allowed.",
          },
          {
            question:
              "How would you handle user authentication in a full-stack app, from signup to a protected page?",
            answer:
              "On signup, hash the password with bcrypt and store only the hash. On login, check it with bcrypt.compare and issue a session or a JWT in an HttpOnly cookie. Middleware verifies it on each protected route, and React calls a /me endpoint on load to learn who is logged in.",
          },
          {
            question:
              "How are passwords hashed and stored?",
            answer:
              "Hashing is one-way, so the original password can't be recovered. Use a slow algorithm like bcrypt, which adds a random salt so identical passwords get different hashes. At login, bcrypt.compare hashes the attempt and compares it to the stored hash.",
          },
          {
            question:
              "How does JWT authentication work?",
            answer:
              "After login, the server signs a JSON Web Token with the user id and an expiry and returns it. The client sends it with each request, and the server verifies the signature without a database lookup. A JWT is signed, not encrypted, so never put secrets in it.",
          },
          {
            question:
              "What's the difference between session-based and JWT authentication, and how do you choose?",
            answer:
              "With sessions, the server stores the data and the browser holds only a session id in a cookie. With JWTs, the token carries the data and the server stores nothing. Sessions are easy to revoke, JWTs scale easily but are hard to revoke. For a single web app, sessions are a solid default.",
          },
          {
            question:
              "Where should a browser app store an authentication token: cookies or localStorage?",
            answer:
              "Prefer an HttpOnly, Secure, SameSite cookie. JavaScript can't read an HttpOnly cookie, so an XSS attack can't steal the token, while any script can read localStorage. The trade-off is that browsers send cookies automatically, so you need SameSite to limit CSRF.",
          },
          {
            question:
              "Why isn't hiding a button or a route in React enough for authorization?",
            answer:
              "Frontend code runs on the user's machine, so they can change it, and anyone can call your API directly with curl. Hidden buttons only improve the experience. The real check must happen on every API endpoint: verify the user's role and whether they own the record.",
          },
          {
            question:
              "How do you protect a full-stack app against cross-site scripting (XSS)?",
            answer:
              "XSS happens when an attacker's script runs in your page, usually through unescaped user content. React escapes JSX values by default, so the risks are dangerouslySetInnerHTML and unsafe links. If you must render user HTML, sanitize it with DOMPurify.",
          },
          {
            question:
              "How do you prevent SQL injection?",
            answer:
              "SQL injection happens when user input is concatenated into a query, so input like ' OR '1'='1 changes what it does. Use parameterized queries, where values are sent separately from the SQL: pool.query('SELECT * FROM users WHERE email = $1', [email]). Also validate input.",
          },
          {
            question:
              "What is CSRF, and how do you defend against it?",
            answer:
              "Cross-site request forgery tricks a logged-in user's browser into sending a state-changing request to your site from another site. It works because browsers attach cookies automatically. Defend with SameSite=Lax or Strict on the session cookie, and a CSRF token the attacker can't read. Never change state on GET requests.",
          },
        ],
      },
      {
        slug: "rendering-performance-and-deployment",
        name: "Rendering, Performance and Production",
        description:
          "How pages get rendered and delivered (CSR, SSR, SSG, SEO), how to find and fix slow load times, and how full-stack apps handle secrets and HTTPS in production.",
        cards: [
          {
            question:
              "What's the difference between client-side rendering, server-side rendering and static site generation?",
            answer:
              "With CSR, the browser builds the page from JavaScript, so navigation is fast but the first load and SEO are weaker. With SSR, the server renders HTML on each request, so content shows up right away. With SSG, pages are built once ahead of time and served as static files, which is fastest but only fits content that rarely changes.",
          },
          {
            question:
              "How would you implement server-side rendering in a modern React app?",
            answer:
              "Use a framework like Next.js, which handles the server rendering for you. The server renders your components to HTML, so the user sees content before the JavaScript loads. The browser then hydrates the page, attaching event handlers so it becomes interactive.",
          },
          {
            question:
              "What can you do to improve the SEO of a React application?",
            answer:
              "A plain React app sends an almost empty HTML page, which crawlers may not read well. The biggest fix is SSR or SSG, for example with Next.js. Also give each page a unique title and meta description, and use semantic HTML.",
          },
          {
            question:
              "How would you find and fix slow load times on a website?",
            answer:
              "Measure first with Lighthouse and the Network tab. Common causes are large images, big JavaScript bundles and slow API or database calls. Fix them by compressing and lazy-loading images, code splitting, caching with a CDN and adding database indexes. Then re-measure.",
          },
          {
            question:
              "A client asks you to speed up their existing site. How do you approach it?",
            answer:
              "Start with an audit instead of guessing: run Lighthouse and check the Network tab. Agree on a goal with the client, then fix the biggest wins first, usually images, bundle size, caching and slow server or database responses. Change one thing at a time, re-measure each time, and report before-and-after numbers so the client sees the result.",
          },
          {
            question:
              "How do you approach performance monitoring in a full-stack application?",
            answer:
              "Watch both sides. On the frontend, track Core Web Vitals and errors with a tool like Sentry. On the backend, track response times, error rate and slow database queries. Set alerts so you hear about problems before users do.",
          },
          {
            question:
              "How do you manage environment variables and secrets across a full-stack app?",
            answer:
              "Keep configuration and secrets out of the code. Locally, use a git-ignored .env file, and in production set the values in the host's dashboard. Gotcha: anything bundled into the frontend is public, so it should only get non-secret values like the API URL.",
          },
          {
            question:
              "What does running a full-stack app on HTTPS in production involve?",
            answer:
              "HTTPS is HTTP over TLS: it encrypts traffic, stops it being changed in transit and proves the server's identity with a certificate. Most hosts issue and renew certificates for you. Redirect all HTTP traffic to HTTPS and mark session cookies Secure. If Express sits behind a proxy that ends TLS, set trust proxy so secure cookies work.",
          },
        ],
      },
      {
        slug: "behavioral-and-career-questions",
        name: "Behavioral and Career Questions",
        description:
          "Model first-person answers to common full-stack interview questions: why full-stack, languages, skills and traits, staying current, design patterns, pair programming and a project you're proud of.",
        cards: [
          {
            question:
              "What interests you about full-stack development?",
            answer:
              "I moved into development after working in a role where I facilitated communication between stakeholders and developers on requirements and bug reports. I saw how much gets lost between a request and the finished feature, and I wanted to build it myself. Full stack appeals to me because I can take a feature from the UI through the API to the data. I've built projects to practice that whole path.",
          },
          {
            question:
              "Which programming languages are you strongest in?",
            answer:
              "JavaScript is my strongest language. I use it on the frontend with React and on the backend with Node and Express, so I can work across the whole stack in one language. I'm also getting more comfortable with SQL and TypeScript. If a team uses something else, I learn the fundamentals first and then build something small with it.",
          },
          {
            question:
              "What skills are most important for a full-stack developer?",
            answer:
              "First, strong fundamentals in one language, in my case JavaScript, since frameworks change but the language doesn't. Second, understanding how the frontend and backend communicate: HTTP, JSON, status codes and authentication. Third, debugging across layers and communicating clearly. The ability to learn quickly matters as much as any single tool.",
          },
          {
            question:
              "What's the most important character trait for a full-stack developer?",
            answer:
              "Adaptability. On any given day you might work on the frontend, the backend or the connection between them, so you have to pick up unfamiliar tools quickly. A bug might look like a React problem and turn out to be a wrong status code from the API. You have to follow it wherever the cause is.",
          },
          {
            question:
              "How do you stay current with new technology?",
            answer:
              "I follow newsletters from instructors whose courses I've taken, such as Jonas Schmedtmann, and watch YouTube channels about web development. I read the official docs of the tools I use. Most important, I build small projects to try new tools, since I only really understand something after using it.",
          },
          {
            question:
              "How comfortable are you with design patterns?",
            answer:
              "I'm comfortable with the ones I use regularly and still learning the formal ones. I work with MVC to separate data, UI and request handling, the Provider pattern through React Context, and middleware in Express. I treat patterns as tools for a known problem and keep code simple rather than force one.",
          },
          {
            question:
              "What is pair programming, and why is it beneficial?",
            answer:
              "Pair programming is two developers working on one task: the driver types and the navigator reviews and thinks ahead, and they swap often. The benefits are fewer bugs and shared knowledge. I like it as a way to learn from more experienced developers.",
          },
          {
            question:
              "Tell me about a project you're proud of.",
            answer:
              "Pick one project and walk through it: the problem, your role, the stack, the hardest challenge and what you'd improve. For example: \"I built a full-stack app with React, Express and a database. The hardest part was authentication, because I had to decide where to store the token. I used an HttpOnly cookie and server-side checks, and I'd add refresh tokens next.\"",
          },
        ],
      },
    ],
  },
  {
    slug: "html",
    name: "HTML",
    description:
      "HTML for junior interviews: the document head and script loading, semantic elements, block and inline behavior, forms and validation, accessibility basics, alt text, ARIA and images.",
    sets: [
      {
        slug: "html-fundamentals-forms-and-accessibility",
        name: "HTML, Forms and Accessibility",
        description:
          "Core HTML for junior interviews: the document head and script loading, semantic elements, block and inline behavior, forms, accessibility basics, alt text, ARIA and images.",
        cards: [
          {
            question:
              "What does <!DOCTYPE html> do?",
            answer:
              "It tells the browser to render the page in standards mode instead of quirks mode, which imitates old browser behavior and can break layouts. It must be the very first line of the document. It doesn't declare a version.",
          },
          {
            question:
              "Which tags do you always put in the head of a page, and what is a meta tag for?",
            answer:
              "A meta tag gives the browser and search engines information about the page and shows nothing itself. I always include <meta charset=\"UTF-8\">, the viewport meta tag so mobile layouts work, a <title> for tabs and search results, and a meta description for the search snippet.",
          },
          {
            question:
              "What's the difference between <script>, <script async> and <script defer>, and what does type=\"module\" do?",
            answer:
              "A plain <script> stops HTML parsing while it downloads and runs. async downloads in parallel and runs as soon as it's ready, in any order, which suits analytics. defer runs after parsing finishes, in order, which suits app code. type=\"module\" scripts are deferred by default.",
          },
          {
            question:
              "What's the difference between <div> and <span>?",
            answer:
              "Both are generic containers with no meaning. A div is block-level and groups sections for layout, and a span is inline and wraps a piece of text. Use them only when no semantic element fits, because a div used as a button loses the behavior a real button gives you.",
          },
          {
            question:
              "What's the difference between id and class?",
            answer:
              "An id must be unique on the page and identifies one element. It's used for anchor links like #section and for <label for=\"email\">. A class is reusable and an element can have several, so classes are what I use for styling.",
          },
          {
            question:
              "What's the difference between inline, block and inline-block elements?",
            answer:
              "Block elements like div and p start on a new line and fill the width. Inline elements like span and a flow within text and ignore width, height and vertical margins. Inline-block flows like text but accepts width, height and margins.",
          },
          {
            question:
              "What is semantic HTML and why does it matter?",
            answer:
              "It means using elements that describe their meaning, like header, nav, main, article, footer and button, instead of generic divs. Screen readers use them to announce roles and let users jump between sections. It also makes the code easier to read and helps search engines.",
          },
          {
            question:
              "How should you use headings, and why only one h1?",
            answer:
              "Headings outline the page, so use them by meaning, not size. Use one h1 for the main topic, then h2 for sections and h3 for subsections, without skipping levels. Screen reader users jump between headings, so a broken outline is hard to use. If it looks too big, fix it with CSS.",
          },
          {
            question:
              "When would you use <button> and when <a>, and why is a div with onClick wrong?",
            answer:
              "Use <a href> to navigate somewhere and <button> to perform an action, like submitting a form or opening a modal. A div with onClick can't be focused with Tab and doesn't respond to Enter or Space, so keyboard users can't use it. A real button gives you all of that for free.",
          },
          {
            question:
              "How do HTML forms submit data without JavaScript?",
            answer:
              "The browser collects every field that has a name attribute and sends the name and value pairs to the URL in action, using the method. GET puts the data in the query string and POST puts it in the request body. Then the page navigates to the response. A field without a name isn't sent, which is a common gotcha.",
          },
          {
            question:
              "How do you validate form input with just HTML?",
            answer:
              "Use built-in attributes like required, type=\"email\", minlength, maxlength, min, max and pattern. The browser blocks submission and shows a message when a field is invalid. It's only a convenience, because users can bypass it, so the server must validate everything again.",
          },
          {
            question:
              "What makes a form field accessible?",
            answer:
              "It needs a visible label connected to the input, like <label for=\"email\">Email</label> with <input id=\"email\" type=\"email\">. Wrapping the input inside the label also works. Placeholders are not labels, because they disappear when you type.",
          },
          {
            question:
              "What is the default type of a <button> inside a form?",
            answer:
              "It is submit. A <button> without a type attribute submits the form when clicked, even if you only meant it to open a menu, which causes surprise page reloads. Set type=\"button\" for buttons that shouldn't submit.",
          },
          {
            question:
              "What does web accessibility mean, and why is it a developer's responsibility?",
            answer:
              "It means building sites that people with disabilities, such as vision, hearing, motor or cognitive ones, can use. Developers decide it through their markup, CSS and JavaScript, since a page built from clickable divs can't be used with a keyboard or screen reader. It's much cheaper to build in from the start.",
          },
          {
            question:
              "How would you check that a page is accessible?",
            answer:
              "I'd check the basics: semantic elements, labels, alt text and enough color contrast. Then I'd use only the keyboard and make sure everything is reachable with a visible focus outline. Last, I'd try a screen reader and a tool like Lighthouse or axe, which only catch part of the problems.",
          },
          {
            question:
              "How do you make a page work with only a keyboard?",
            answer:
              "Use native elements like links, buttons and inputs, because they're focusable and respond to Enter or Space by default. Keep the tab order matching the visual order. Never remove the focus outline without replacing it with a clear one.",
          },
          {
            question:
              "How do screen readers read a web page?",
            answer:
              "They read the browser's accessibility tree, which is built from the DOM and gives each element a role, a name and a state. Semantic elements give the right roles automatically. You help by adding labels, alt text and clear link text, and by keeping the DOM order logical.",
          },
          {
            question:
              "How do you write good alt text?",
            answer:
              "Describe the image's purpose, not its appearance, and skip \"image of\", because the screen reader already announces an image. For a decorative image, use an empty alt, alt=\"\", so it's skipped. Leaving the attribute off entirely is worse, because some readers then read the file name.",
          },
          {
            question:
              "What is ARIA, and when would you use it?",
            answer:
              "ARIA is a set of attributes like role, aria-label and aria-expanded that add accessibility information when native HTML can't. The first rule is to use a native element if one can do the job, because wrong ARIA is worse than none. A typical use is aria-label on an icon-only button.",
          },
          {
            question:
              "How do you make a modal dialog accessible?",
            answer:
              "Use the native dialog element opened with showModal(). It moves focus into the dialog, blocks the rest of the page and closes on Escape. Give it a heading for its name and return focus to the button that opened it when it closes.",
          },
          {
            question:
              "How do you announce changes like form errors, toasts or loading states to screen readers?",
            answer:
              "A screen reader only reads what has focus, so changing content elsewhere needs a live region. role=\"status\" (or aria-live=\"polite\") announces new text politely, and role=\"alert\" announces urgent errors immediately. The region must exist in the page before its text changes.",
          },
          {
            question:
              "What accessibility problems do single-page apps have with route changes, and how do you fix them?",
            answer:
              "Clicking a link swaps the content without a page load, so a screen reader user hears nothing about the new page and focus stays where it was. Fix it by updating document.title on every route and moving focus to the new page's main heading.",
          },
          {
            question:
              "How do you make an icon-only button accessible?",
            answer:
              "Give it an accessible name, because a screen reader otherwise announces just \"button\". Use <button aria-label=\"Close dialog\"> and hide the decorative SVG with aria-hidden=\"true\". Use a real button so it works with the keyboard.",
          },
          {
            question:
              "A design shows a whole card as clickable. How would you build it accessibly?",
            answer:
              "Put a real link around the card's heading, then stretch its clickable area over the whole card with CSS: .card { position: relative } and .card-link::after { content: \"\"; position: absolute; inset: 0; }. Keyboard and screen reader users get a normal link, which a div with onClick wouldn't give them.",
          },
          {
            question:
              "How do you stop images from causing layout shift, and how do you lazy-load them?",
            answer:
              "Put width and height attributes on every img, so the browser reserves space before the file arrives and the content below doesn't jump. For images below the fold, add loading=\"lazy\". Don't lazy-load the main image at the top of the page.",
          },
        ],
      },
    ],
  },
  {
    slug: "javascript",
    name: "JavaScript",
    description:
      "Core JavaScript for interviews: types and coercion, arrays and objects, scope and closures, prototypes and classes, the DOM and events, async code and the event loop, and modules.",
    sets: [
      {
        slug: "language-fundamentals",
        name: "Language Fundamentals",
        description:
          "What JavaScript is, its data types, type coercion, equality, truthiness, variables and the basic building blocks of the language.",
        cards: [
          {
            question:
              "How would you describe JavaScript as a language?",
            answer:
              "JavaScript is a high-level, dynamically typed, multi-paradigm language, meaning you can write procedural, object-oriented or functional code. It's single-threaded with a non-blocking event loop, and it runs in the browser and, through Node.js, on servers.",
          },
          {
            question:
              "Where is JavaScript used besides adding interactivity to web pages?",
            answer:
              "In the browser it updates the DOM and handles events, and frameworks like React build full apps with it. On the server, Node.js runs it to build APIs. It also powers mobile apps (React Native) and desktop apps (Electron).",
          },
          {
            question:
              "What are JavaScript's primitive types?",
            answer:
              "There are seven: string, number, bigint, boolean, undefined, null and symbol. Everything else, including arrays and functions, is an object. Primitives are immutable and compared by value, while objects are compared by reference. One well-known quirk: typeof null returns \"object\", a bug kept for backward compatibility.",
          },
          {
            question:
              "What does typeof return, and what are its quirks?",
            answer:
              "typeof returns a string naming a value's type: 'string', 'number', 'bigint', 'boolean', 'undefined', 'symbol', 'object' or 'function'. Its quirks are that typeof null is 'object', arrays are also 'object' (use Array.isArray instead), and typeof NaN is 'number'. Functions are objects, but typeof gives them their own 'function' result.",
          },
          {
            question:
              "What does it mean that JavaScript is dynamically typed?",
            answer:
              "Types belong to values, not variables. You don't declare a type, and the same variable can hold a number and later a string. Types are checked at runtime, so type errors only show up when the code runs rather than before it. That's the main gap TypeScript fills, by adding static type checking at build time.",
          },
          {
            question:
              "What is type coercion, and what's the difference between implicit and explicit coercion?",
            answer:
              "Type coercion is converting a value from one type to another. Explicit coercion is when you do it on purpose, like Number('42'). Implicit coercion is when JavaScript does it for you, like '5' * 2 giving 10. Implicit coercion causes bugs, so I prefer to convert explicitly.",
          },
          {
            question:
              "What happens when you use + versus -, * or / with a string and a number?",
            answer:
              "If either operand of + is a string, + concatenates, so '5' + 2 is '52'. The other arithmetic operators only work on numbers, so they convert strings to numbers: '5' - 2 is 3 and '5' * '2' is 10. If a string can't be converted, the result is NaN.",
          },
          {
            question:
              "How do you convert a string to a number, and a number to a string?",
            answer:
              "For string to number, use Number('42'), the unary plus +'42', or Number.parseInt and Number.parseFloat when the string may have trailing text like '42px'. For number to string, use String(42), num.toString() or a template literal. Number() returns NaN for anything that isn't fully numeric, while parseInt reads as far as it can.",
          },
          {
            question:
              "What's the difference between == and ===, and which do you use?",
            answer:
              "=== compares value and type without converting anything. == converts both sides to a common type first, which gives surprises like 0 == '' being true. I default to === so comparisons are predictable.",
          },
          {
            question:
              "What are the falsy values in JavaScript?",
            answer:
              "There are eight: false, 0, -0, 0n (BigInt zero), '' (the empty string), null, undefined and NaN. Everything else is truthy, including '0', 'false', empty arrays and empty objects. This matters whenever a value is used as a condition, like if (count), because a valid 0 is treated as false.",
          },
          {
            question:
              "What's the difference between null and undefined?",
            answer:
              "undefined means a value hasn't been assigned: an uninitialized variable, a missing property or a function with no return value. null is an intentional \"no value\" that a developer sets on purpose. typeof undefined is 'undefined' while typeof null is 'object'. They're loosely equal (null == undefined) but not strictly equal.",
          },
          {
            question:
              "What's the difference between var, let and const?",
            answer:
              "var is function-scoped and can be redeclared. let and const are block-scoped, and using them before their declaration throws a ReferenceError. const can't be reassigned, but an object or array held in a const can still be changed. I default to const and use let only when a value needs reassigning.",
          },
          {
            question:
              "Can you change an array or object declared with const?",
            answer:
              "Yes. const prevents reassigning the variable, not changing the value it points to. You can push to a const array or update a property on a const object, but you can't assign a new array or object to that variable. To prevent changes to the object itself, use Object.freeze, which is shallow.",
          },
          {
            question:
              "What's the difference between an expression and a statement?",
            answer:
              "An expression produces a value, like 3 + 4 or a function call. A statement performs an action, like an if or a for loop. That's why you use a ternary, not an if, inside JSX or a template literal: only expressions are allowed there.",
          },
          {
            question:
              "What is the ternary operator, and when would you use it instead of an if statement?",
            answer:
              "condition ? a : b is an expression that returns one of two values. Because it produces a value, you can use it in assignments, returns and JSX, where an if can't go. I keep it for simple either/or values, since nested ternaries are hard to read.",
          },
          {
            question:
              "What is strict mode, and what does it change?",
            answer:
              "Strict mode, enabled with 'use strict', makes JavaScript throw errors instead of failing silently. For example, assigning to an undeclared variable throws instead of creating a global. ES modules and class bodies run in strict mode automatically.",
          },
          {
            question:
              "What's the difference between a function declaration and a function expression?",
            answer:
              "A function declaration is a statement, like function add() {}, and is fully hoisted, so you can call it before it appears in the code. A function expression assigns a function to a variable, like const add = function () {}, and can only be called after that line runs. Arrow functions are always expressions.",
          },
          {
            question:
              "What's the difference between a parameter and an argument?",
            answer:
              "A parameter is the named placeholder in a function's definition, like value in function square(value). An argument is the actual value passed in the call, like 4 in square(4). Missing arguments become undefined.",
          },
          {
            question:
              "What's the difference between dot notation and bracket notation for accessing properties?",
            answer:
              "Dot notation, user.name, works when you know the property name. Bracket notation, user[key], takes any expression, so you use it when the key is in a variable or contains spaces or hyphens. A common bug is writing obj.key when you meant obj[key].",
          },
          {
            question:
              "What do break and continue do in a loop?",
            answer:
              "continue skips the rest of the current iteration and moves on to the next one. break exits the loop entirely. Both work in for, for...of, while and do...while loops, but not inside forEach, because forEach calls a function for each element and there's no loop to break out of.",
          },
          {
            question:
              "What is a guard clause?",
            answer:
              "A guard clause is an early return at the top of a function that exits when a condition isn't met, like if (!user) return;. It replaces nested if/else blocks, so the main logic isn't deeply indented and is easier to read. It's a common pattern for validating inputs or handling edge cases before doing the real work.",
          },
          {
            question:
              "What does refactoring mean?",
            answer:
              "Refactoring is restructuring existing code without changing what it does, to make it easier to read and maintain. Examples are moving duplicated code into a function or renaming things clearly. Tests make it safer, because they confirm the behavior didn't change.",
          },
          {
            question:
              "How do you debug JavaScript in the browser?",
            answer:
              "Beyond console.log, I use the DevTools debugger. I set breakpoints in the Sources panel or write a debugger; statement, then when execution pauses I inspect variables and the call stack and step through the code line by line.",
          },
          {
            question:
              "How do you approach a programming problem you haven't seen before?",
            answer:
              "First I make sure I understand the problem, asking about inputs, outputs and edge cases. Then I break it into smaller steps and talk through my approach before coding. Finally I test it with a few examples, including edge cases.",
          },
        ],
      },
      {
        slug: "strings",
        name: "Strings",
        description:
          "How strings work in JavaScript and the built-in methods for searching, slicing, transforming and comparing them.",
        cards: [
          {
            question:
              "If strings are primitives, how can you call methods on them?",
            answer:
              "JavaScript temporarily wraps the string primitive in a String object, called autoboxing, runs the method on it and returns a primitive result. That's why 'hi'.toUpperCase() works even though 'hi' isn't an object.",
          },
          {
            question:
              "Are strings mutable in JavaScript?",
            answer:
              "No, strings are immutable. Methods like toUpperCase, replace and slice return a new string instead of changing the original, and assigning to an index like str[0] = 'X' does nothing. To change a string you build a new one, and you can chain methods, like str.trim().toLowerCase().",
          },
          {
            question:
              "How do you get a string's length and access its characters?",
            answer:
              "str.length gives the number of characters. You read a character with bracket notation, str[0], or with str.at(-1), which accepts negative indexes to count from the end.",
          },
          {
            question:
              "How do you find where a character or word appears in a string?",
            answer:
              "indexOf returns the index of the first match and lastIndexOf the index of the last. Both return -1 if there's no match, and both work for single characters and longer substrings. If you only need a yes or no, includes is clearer than checking indexOf !== -1.",
          },
          {
            question:
              "What's the difference between slice and substring?",
            answer:
              "Both return part of a string, from a start index up to but not including an end index, without changing the original. The difference is negative numbers: slice counts them from the end, so 'airline'.slice(-4) is 'line', while substring treats them as 0. I use slice, since arrays have it too.",
          },
          {
            question:
              "How do you check whether a string contains, starts with or ends with a substring?",
            answer:
              "includes returns true if the substring appears anywhere, startsWith checks the beginning and endsWith checks the end. All three return booleans and are case-sensitive, so I normalize case first when the input comes from users, for example email.toLowerCase().endsWith('@gmail.com').",
          },
          {
            question:
              "Why should you normalize a string's case before comparing it?",
            answer:
              "String comparisons are case-sensitive, so 'Knife' and 'knife' don't match. When comparing user input like emails or search terms, I convert both sides with toLowerCase() and usually trim() the whitespace first.",
          },
          {
            question:
              "How would you capitalize the first letter of a name?",
            answer:
              "Take the first character, uppercase it, and add the rest lowercased: name[0].toUpperCase() + name.slice(1).toLowerCase(). For a full name, split it on spaces, capitalize each word with map and join the words back together. Since strings are immutable, this returns a new string.",
          },
          {
            question:
              "How do you remove whitespace from a string?",
            answer:
              "trim() removes whitespace from both ends, and trimStart() and trimEnd() remove it from one side. They don't touch spaces in the middle; for those, use replaceAll(' ', '') or a regular expression. Trimming is a standard step when cleaning form input, usually combined with toLowerCase for emails.",
          },
          {
            question:
              "What's the difference between replace and replaceAll?",
            answer:
              "With a string pattern, replace changes only the first match and replaceAll changes every match. Both return a new string. Older code does the same with a regular expression and the g flag, like str.replace(/ /g, '').",
          },
          {
            question:
              "How do split and join work together?",
            answer:
              "split breaks a string into an array at a separator, so 'a-b-c'.split('-') gives ['a', 'b', 'c']. join does the opposite, combining an array into a string, like words.join(' '). Together they let you split a sentence into words, map over them, and join them back.",
          },
          {
            question:
              "What do padStart and padEnd do, and when would you use them?",
            answer:
              "They add a character to the start or end of a string until it reaches a given length, so '5'.padStart(2, '0') gives '05'. They're useful for formatting times and ids, and for aligning text. A classic example is masking a card number: take the last four digits with slice(-4) and padStart them back to the full length with '*'.",
          },
          {
            question:
              "How do you repeat a string?",
            answer:
              "str.repeat(n) returns a new string with the original repeated n times, like '-'.repeat(10). It's handy for building separators, simple text bars or indentation.",
          },
          {
            question:
              "What are template literals, and why use them instead of concatenation?",
            answer:
              "Template literals are strings written with backticks that can embed expressions with ${...}, like `Hello, ${name}`. They're easier to read than chaining + operators, can span multiple lines and can hold any expression, including function calls and ternaries.",
          },
        ],
      },
      {
        slug: "array-methods",
        name: "Array Methods",
        description:
          "The array methods interviewers expect you to know: adding and removing, slicing, iterating, transforming, searching, sorting and copying.",
        cards: [
          {
            question:
              "What are the ways to create an array, and what's the catch with new Array?",
            answer:
              "The usual way is an array literal, [1, 2, 3]. You can also use new Array(), Array.of() or Array.from(). The catch is that new Array(3) with a single number creates an empty array of length 3, not [3], while Array.of(3) gives [3].",
          },
          {
            question:
              "How do you add and remove elements at the start and end of an array?",
            answer:
              "push adds to the end and pop removes from the end; unshift adds to the start and shift removes from the start. All four change the original array. push and unshift return the new length, while pop and shift return the removed element.",
          },
          {
            question:
              "What's the difference between slice and splice?",
            answer:
              "slice returns a new array containing part of the original and doesn't change the original. splice changes the original array in place: it removes, replaces or inserts elements and returns the removed ones. An easy way to remember it is that splice mutates and slice doesn't. Both accept negative indexes to count from the end.",
          },
          {
            question:
              "How does slice work with its arguments?",
            answer:
              "arr.slice(start, end) returns the elements from start up to but not including end, so [10, 20, 30, 40].slice(1, 3) is [20, 30]. Leaving out end goes to the end of the array, negative indexes count from the end, and slice() with no arguments makes a shallow copy.",
          },
          {
            question:
              "How do you use splice to remove or insert elements?",
            answer:
              "arr.splice(start, deleteCount, ...items) removes elements from start, inserts any items in their place and returns the removed ones. arr.splice(2, 1) removes the element at index 2, and arr.splice(2, 0, 'x') inserts 'x' at index 2 without removing anything.",
          },
          {
            question:
              "What does the at method do?",
            answer:
              "arr.at(i) returns the element at index i, like bracket notation, but it also accepts negative indexes: arr.at(-1) is the last element. That's cleaner than arr[arr.length - 1]. arr[-1] doesn't work that way; it just returns undefined.",
          },
          {
            question:
              "How do concat and join work?",
            answer:
              "concat merges arrays and returns a new array without changing the originals, so a.concat(b) is equivalent to [...a, ...b]. join combines an array's elements into a string, separated by the argument you pass, so ['a', 'b'].join('-') gives 'a-b'. The default separator is a comma.",
          },
          {
            question:
              "What's the difference between forEach and a for...of loop?",
            answer:
              "Both visit every element, but forEach calls a callback for each one. Because it's a callback, you can't break or continue, and await inside it doesn't pause the loop. for...of is a plain loop, so it supports break, continue and await. I use forEach for simple side effects and for...of when I need control.",
          },
          {
            question:
              "What's the difference between forEach and map?",
            answer:
              "forEach runs a function for each element and returns undefined; it's for side effects like logging. map returns a new array of the results, the same length as the original. If you're building a new array, use map.",
          },
          {
            question:
              "Explain map, filter and reduce.",
            answer:
              "All three return a new result without changing the original array. map transforms each element and returns a new array of the same length. filter returns a new array with only the elements for which the callback returns true. reduce combines all the elements into a single value, like a sum.",
          },
          {
            question:
              "How does reduce work, and what is the initial value for?",
            answer:
              "arr.reduce((acc, cur) => ..., initialValue) calls the callback for each element, and what it returns becomes the accumulator for the next call; the final accumulator is the result. For a sum: arr.reduce((acc, cur) => acc + cur, 0). Always pass the initial value, because without it reduce throws on an empty array.",
          },
          {
            question:
              "What can reduce be used for besides summing numbers?",
            answer:
              "Anything that turns an array into a single value of any type: a maximum, counts of occurrences in an object, items grouped by a property, or a lookup object built from a list of records. When a more specific method exists, like Math.max(...arr), I use that for readability.",
          },
          {
            question:
              "What's the difference between find, findIndex, findLast and filter?",
            answer:
              "find returns the first element that matches a condition, or undefined if none does. findIndex returns that element's index, or -1. findLast and findLastIndex search from the end. filter returns an array of every match. When you expect one result, like a user by id, find is clearer and stops at the first match.",
          },
          {
            question:
              "What's the difference between includes, some and every?",
            answer:
              "includes checks whether an array contains a specific value, so it works for primitives but can't find an object by its properties. some takes a callback and returns true if at least one element passes it, and every returns true only if all elements pass. Both stop as soon as the answer is known.",
          },
          {
            question:
              "What do flat and flatMap do?",
            answer:
              "flat flattens nested arrays one level by default, or deeper with a depth argument like flat(2). flatMap maps each element and then flattens the result one level, in a single step. It's useful when each element maps to an array, like accounts.flatMap(acc => acc.transactions).",
          },
          {
            question:
              "Why does [10, 1, 2].sort() give [1, 10, 2], and how do you sort numbers correctly?",
            answer:
              "By default, sort converts the elements to strings and compares them as text, so '10' comes before '2'. To sort numbers, pass a compare function: (a, b) => a - b for ascending and (a, b) => b - a for descending. Also, sort mutates the original array; toSorted returns a sorted copy.",
          },
          {
            question:
              "How do you sort an array of objects by a property?",
            answer:
              "Pass a compare function that compares that property: users.sort((a, b) => a.age - b.age) for numbers, or users.sort((a, b) => a.name.localeCompare(b.name)) for strings. Use toSorted instead if the original array shouldn't change, for example when it's React state.",
          },
          {
            question:
              "Which array methods mutate the original array, and why does it matter?",
            answer:
              "push, pop, shift, unshift, splice, sort, reverse and fill mutate. map, filter, slice, concat and the newer toSorted, toReversed, toSpliced and with return new arrays. It matters in React, where state has to be updated with a new array rather than a mutated one for the change to be detected.",
          },
          {
            question:
              "How do you sort, reverse or change one element without mutating the original array?",
            answer:
              "ES2023 added non-mutating versions: toSorted, toReversed and toSpliced return a changed copy, and arr.with(index, value) returns a copy with one element replaced. Before these existed, the usual pattern was to copy first, like [...arr].sort() or arr.slice().reverse(). These are the standard way to update arrays in React state.",
          },
          {
            question:
              "How do you make a shallow copy of an array?",
            answer:
              "Use spread syntax, [...arr], arr.slice() or Array.from(arr). All three create a new array, but it's shallow: nested objects and arrays are still shared with the original, so changing one of them changes both. For a deep copy, use structuredClone(arr).",
          },
          {
            question:
              "What does Array.from do?",
            answer:
              "Array.from creates a real array from anything iterable or array-like, such as a NodeList, a Set, a Map or a string, which gives you access to array methods like map and filter. It takes an optional mapping function as a second argument, so Array.from({ length: 5 }, (_, i) => i + 1) creates [1, 2, 3, 4, 5].",
          },
          {
            question:
              "What does fill do?",
            answer:
              "arr.fill(value) sets every element to a value and mutates the array, like new Array(5).fill(0). The gotcha is that filling with an object puts the same object reference in every slot, so use Array.from with a function to create separate objects.",
          },
          {
            question:
              "How do you group array elements, for example deposits versus withdrawals?",
            answer:
              "Object.groupBy(array, callback) calls the callback for each element and uses its return value as the group key. Object.groupBy(movements, m => m > 0 ? 'deposits' : 'withdrawals') returns an object with a deposits array and a withdrawals array. Map.groupBy does the same but returns a Map.",
          },
          {
            question:
              "What is method chaining with arrays, and what should you watch out for?",
            answer:
              "Because map, filter and similar methods return new arrays, you can chain them: arr.filter(...).map(...).reduce(...). It's readable, but each step loops over the array again, so long chains on very large arrays can be slow. Avoid chaining methods that mutate, like sort.",
          },
          {
            question:
              "How do you check whether a value is an array?",
            answer:
              "Array.isArray(value). typeof returns 'object' for arrays, so it can't tell an array from a plain object.",
          },
        ],
      },
      {
        slug: "destructuring-spread-modern-operators",
        name: "Destructuring, Spread & Modern Operators",
        description:
          "ES6+ syntax used in everyday code: destructuring, spread and rest, short-circuiting, nullish coalescing, optional chaining and looping over objects.",
        cards: [
          {
            question:
              "What is destructuring?",
            answer:
              "Destructuring unpacks values from arrays, or properties from objects, into separate variables. Arrays work by position, const [first, second] = arr, and objects by name, const { name, age } = user. React uses it everywhere, like const [count, setCount] = useState(0).",
          },
          {
            question:
              "How do you skip elements, set defaults and destructure nested arrays?",
            answer:
              "Leave a gap to skip a position: const [first, , third] = arr. Add = for a default, which is used when the value is undefined: const [a = 1, b = 1] = [8] gives a = 8 and b = 1. Nested arrays are destructured with nested brackets: const [x, [y, z]] = [2, [5, 6]].",
          },
          {
            question:
              "How do you swap two variables with destructuring?",
            answer:
              "[a, b] = [b, a]. The right side builds a temporary array of the current values, and the left side destructures it back in the opposite order, so you don't need a temporary variable.",
          },
          {
            question:
              "How do you rename variables and set defaults when destructuring objects?",
            answer:
              "Use a colon to rename: const { name: userName } = user creates a variable called userName. Use = for a default, applied when the property is undefined: const { menu = [] } = restaurant. They combine: const { menu: items = [] } = restaurant. Defaults are useful when data from an API might be missing a field.",
          },
          {
            question:
              "How do you destructure nested objects?",
            answer:
              "Mirror the object's shape: const { fri: { open, close } } = openingHours pulls open and close out of the fri object, and you can rename at the same time, like { fri: { open: o, close: c } }. fri itself isn't created as a variable. If fri is undefined this throws, so a default like { fri: { open } = {} } guards against it.",
          },
          {
            question:
              "How do you destructure into variables that already exist?",
            answer:
              "Wrap the whole assignment in parentheses: ({ a, b } = obj);. Without them, JavaScript reads the opening curly brace as the start of a code block, not an object pattern, and throws a syntax error. Array destructuring doesn't need this: [a, b] = arr works as is.",
          },
          {
            question:
              "Why destructure an object in a function's parameters?",
            answer:
              "With one options object, like function createUser({ name, role = 'student' }), callers pass arguments by name instead of remembering their order, and defaults live in one place. It's the same pattern React components use for props.",
          },
          {
            question:
              "Can a function return multiple values?",
            answer:
              "Not directly, but it can return an array or object that the caller destructures, like const [min, max] = getRange(nums) or const { data, error } = await fetchUser(). Returning an object is safer when there are more than two values, since callers pick values by name rather than position.",
          },
          {
            question:
              "What does the spread operator do?",
            answer:
              "Spread, written ..., expands an array, string or other iterable into individual elements, or an object into its properties. Common uses are copying, [...arr] and { ...obj }; merging, [...a, ...b] and { ...defaults, ...options }; and passing array elements as arguments, Math.max(...nums). Copies are shallow.",
          },
          {
            question:
              "How do you copy or merge objects with spread, and what's the catch?",
            answer:
              "{ ...obj } makes a shallow copy and { ...a, ...b } merges objects, with later properties winning. { ...user, name: 'New' } updates one property without mutating the original, the standard pattern for React state. The catch is that nested objects are still shared.",
          },
          {
            question:
              "What's the difference between spread and rest?",
            answer:
              "They use the same ... syntax but do opposite things. Spread expands an array or object into separate values, like in an array literal or function call. Rest collects the remaining values into an array, like in a function's parameter list or on the left of a destructuring.",
          },
          {
            question:
              "How does the rest pattern work in destructuring?",
            answer:
              "Rest collects whatever is left into a new array or object. const [first, ...others] = [1, 2, 3] gives first = 1 and others = [2, 3]. const { password, ...safeUser } = user keeps every property except password in safeUser, a common way to strip a field before sending data. The rest element has to come last.",
          },
          {
            question:
              "What are rest parameters?",
            answer:
              "A rest parameter, like function sum(...numbers), collects any number of arguments into a real array. It replaces the old arguments object. It must be the last parameter, and you can combine it with regular ones: function log(level, ...messages).",
          },
          {
            question:
              "How do && and || work beyond true and false?",
            answer:
              "They accept any type and return one of their operands, not necessarily a boolean, and they short-circuit. || returns the first truthy operand, so name || 'Guest' sets a fallback. && returns the first falsy operand, so user && user.name only reads name when user exists.",
          },
          {
            question:
              "How can short-circuiting replace an if statement?",
            answer:
              "isLoggedIn && showDashboard() only calls the function when isLoggedIn is truthy, and value || defaultValue picks a fallback. React uses the same idea: {isLoading && <Spinner />}. It's concise, but for anything with several steps an if statement is clearer. Watch out in JSX: {count && <List />} renders 0 when count is 0.",
          },
          {
            question:
              "What's the difference between ?? and ||?",
            answer:
              "?? returns the right side only when the left is null or undefined. || returns it for any falsy value, including 0, '' and false. So guests ?? 10 keeps a valid 0, while guests || 10 wrongly replaces it with 10.",
          },
          {
            question:
              "What do ||=, &&= and ??= do?",
            answer:
              "They're logical assignment operators. a ||= b assigns b only if a is falsy, a ??= b assigns b only if a is null or undefined, and a &&= b assigns b only if a is truthy. For example, options.retries ??= 3 sets a default without overwriting a 0.",
          },
          {
            question:
              "What is optional chaining?",
            answer:
              "The ?. operator returns undefined if the value before it is null or undefined, instead of throwing a TypeError. user?.address?.street safely reads a nested property that might not exist. It pairs well with ??, as in user?.name ?? 'Anonymous'.",
          },
          {
            question:
              "What's the difference between for...of and for...in?",
            answer:
              "for...of loops over the values of an iterable, like an array, string, Set or Map. for...in loops over an object's property keys as strings, including inherited ones. Avoid for...in on arrays; use for...of for arrays and Object.keys or Object.entries for objects.",
          },
          {
            question:
              "How do you get the index while looping with for...of?",
            answer:
              "Loop over arr.entries(), which yields [index, value] pairs, and destructure them: for (const [i, item] of arr.entries()) { ... }. That keeps for...of's support for break, continue and await while giving you the index.",
          },
          {
            question:
              "How do you loop over an object's keys, values or entries?",
            answer:
              "Object.keys(obj) returns the keys, Object.values(obj) the values and Object.entries(obj) the [key, value] pairs, all as arrays. Loop over them with for...of: for (const [key, value] of Object.entries(obj)).",
          },
          {
            question:
              "What are enhanced object literals?",
            answer:
              "They're ES6 shortcuts for writing object literals. Property shorthand lets you write { name, age } instead of { name: name, age: age }. Method shorthand lets you write greet() {} instead of greet: function () {}. Computed property names let you use an expression as a key, like { [`day-${i}`]: hours }.",
          },
          {
            question:
              "What is JSON, and how do you convert between JSON and JavaScript values?",
            answer:
              "JSON is a text format for data, based on JavaScript's object and array syntax, and it's what most web APIs send and receive. JSON.stringify turns a value into a JSON string, and JSON.parse turns it back. JSON only holds plain data, so functions and undefined are dropped and Dates become strings.",
          },
        ],
      },
      {
        slug: "sets-maps-hash-tables",
        name: "Sets, Maps & Hash Tables",
        description:
          "JavaScript's built-in collections: how Sets and Maps work, when to use them instead of arrays and objects, WeakMap, and how hash tables work.",
        cards: [
          {
            question:
              "What are JavaScript's main built-in data structures, and when do you use each?",
            answer:
              "Arrays, objects, Sets and Maps. Use an array for an ordered list with index access. Use an object for a record with named properties, or for JSON data. Use a Set when values must be unique and you need fast lookups. Use a Map for key-value pairs with non-string keys or frequent additions and removals.",
          },
          {
            question:
              "What is a Set?",
            answer:
              "A Set is a collection of unique values; adding a value that's already there does nothing. It keeps insertion order, is iterable with for...of, and has no indexes. Its main methods are add, has, delete and clear, and size gives the count. has is O(1) on average, compared with O(n) for array.includes.",
          },
          {
            question:
              "How do you remove duplicates from an array?",
            answer:
              "Pass it through a Set and spread it back into an array: [...new Set(arr)]. The Set keeps only unique values, in the order they first appeared. This works for primitives; objects are compared by reference, so two different objects with the same contents both stay.",
          },
          {
            question:
              "When would you use a Set instead of an array?",
            answer:
              "When values must be unique, or when you check membership often. set.has(x) is O(1) on average, while array.includes(x) scans the whole array, which adds up inside loops. A typical example is tracking ids you've already seen. If you need indexes or duplicates, stick with an array.",
          },
          {
            question:
              "What set operations does JavaScript support?",
            answer:
              "Newer JavaScript Sets have union (values in either), intersection (values in both) and difference (values in the first but not the second), each returning a new Set. Older code did it with filter and has, like [...a].filter(x => b.has(x)).",
          },
          {
            question:
              "What is a Map?",
            answer:
              "A Map stores key-value pairs where keys can be any type, including objects and numbers, without converting them to strings. You use set, get, has, delete and clear, and size gives the number of entries. It keeps insertion order and is directly iterable with for...of.",
          },
          {
            question:
              "What's the difference between a Map and an object?",
            answer:
              "Map keys can be any type, while object keys are always strings or symbols. Maps have a size property and are directly iterable, while objects need Object.keys or Object.entries. Maps handle frequent additions and deletions well and have no inherited keys. Objects are better for fixed records, JSON and methods.",
          },
          {
            question:
              "When would you choose a Map over an object?",
            answer:
              "When keys aren't strings, such as DOM elements or objects; when keys come from user input, since a Map can't clash with inherited properties like __proto__; when you add and remove entries often; or when you need the count, or to iterate in insertion order. If the data has a known shape or needs to be sent as JSON, I use an object.",
          },
          {
            question:
              "How do you iterate over a Map or a Set?",
            answer:
              "Both work with for...of. A Map yields [key, value] pairs, so you destructure them: for (const [key, value] of map). Both also have keys(), values(), entries() and forEach.",
          },
          {
            question:
              "How do you convert between Maps, Sets, arrays and objects?",
            answer:
              "Spread or Array.from turns them into arrays: [...set], [...map] (which gives [key, value] pairs), [...map.keys()] or [...map.values()]. Going the other way, new Set(array) and new Map(entries) accept any iterable. new Map(Object.entries(obj)) converts an object to a Map, and Object.fromEntries(map) converts a Map back to an object.",
          },
          {
            question:
              "What is a WeakMap, and when would you use one?",
            answer:
              "A WeakMap is a Map whose keys must be objects and are held weakly: if nothing else references a key, it can be garbage collected along with its value. It isn't iterable and has no size. It's useful for attaching extra data or a cache to objects, like DOM nodes, without causing memory leaks.",
          },
          {
            question:
              "What is a hash table?",
            answer:
              "A hash table stores key-value pairs in an array. A hash function turns each key into an index, so lookups, inserts and deletes take O(1) time on average. When two keys land on the same index, called a collision, it's handled by chaining, which keeps a list at each index. Many collisions slow it toward O(n).",
          },
          {
            question:
              "How do objects and Maps relate to hash tables in JavaScript?",
            answer:
              "Both work as hash tables, with O(1) lookups on average. Objects are fine for simple string keys, but numbers become strings and inherited properties can clash with your keys. Map is the dedicated hash table: any key type, insertion order, a size property and better performance for frequent changes.",
          },
          {
            question:
              "How would you implement a hash table yourself?",
            answer:
              "Use an array of buckets and a hash function that turns a key into a number, then take it modulo the array length to get an index. Each bucket holds a list of [key, value] pairs to handle collisions. get, set and delete hash the key and then search that bucket. If the table gets too full, resize it and rehash the entries.",
          },
          {
            question:
              "What's the time complexity of common operations on arrays, objects, Sets and Maps?",
            answer:
              "Reading an array by index and push and pop are O(1). Searching an array with includes or find is O(n), and so are shift and unshift. Lookups, inserts and deletes on objects, Maps and Sets are O(1) on average, so converting an array to a Set before repeated lookups is much faster.",
          },
          {
            question:
              "Do objects keep their keys in order?",
            answer:
              "Yes, with a catch: integer-like keys come first in ascending order, then string keys in the order they were added. So { b: 1, 2: 'x', a: 2, 1: 'y' } has the keys '1', '2', 'b', 'a'. If you need strict insertion order for every key, use a Map.",
          },
        ],
      },
      {
        slug: "numbers-dates-intl-timers",
        name: "Numbers, Dates, Intl & Timers",
        description:
          "How JavaScript stores numbers, rounding and parsing, BigInt, working with dates, formatting for any locale with Intl, and timers.",
        cards: [
          {
            question:
              "Why doesn't 0.1 + 0.2 equal 0.3 in JavaScript?",
            answer:
              "JavaScript numbers are floating-point values stored in binary, and some decimals like 0.1 can't be stored exactly, just as 1/3 can't be written exactly in decimal. So 0.1 + 0.2 is 0.30000000000000004. For money, store amounts as integers in cents.",
          },
          {
            question:
              "How do Number, parseInt and parseFloat differ when converting strings?",
            answer:
              "Number('42') and the unary plus +'42' convert the whole string and return NaN if any part isn't numeric. parseInt('42px', 10) and parseFloat('2.5rem') read a number from the start and stop at the first invalid character, so they're useful for values with units.",
          },
          {
            question:
              "What is NaN, and how do you check for it?",
            answer:
              "NaN means \"Not a Number\": the result of an invalid numeric operation, like Number('abc') or 0 / 0. Its type is still 'number', and it's the only value not equal to itself, so NaN === NaN is false. Use Number.isNaN(x) to check for it.",
          },
          {
            question:
              "How do you check whether a value is a valid number or an integer?",
            answer:
              "Number.isFinite(x) returns true only for real numbers, excluding NaN and Infinity, which makes it a good general check. Number.isInteger(x) checks for whole numbers. Neither converts its argument, so Number.isFinite('5') is false: convert user input first, then check it.",
          },
          {
            question:
              "What's the difference between Math.round, Math.floor, Math.ceil and Math.trunc?",
            answer:
              "Math.round rounds to the nearest integer, Math.ceil rounds up and Math.floor rounds down. Math.trunc just removes the decimal part. They differ for negative numbers: Math.floor(-2.5) is -3, because it rounds toward negative infinity, while Math.trunc(-2.5) is -2.",
          },
          {
            question:
              "How do you round to a set number of decimal places?",
            answer:
              "num.toFixed(2) rounds to two decimals but returns a string, so convert it back with + or Number() if you need to keep calculating: +num.toFixed(2). For display, Intl.NumberFormat is also a good option because it handles locale formatting.",
          },
          {
            question:
              "How do you generate a random integer in a range?",
            answer:
              "Math.random() returns a float from 0 up to but not including 1. For an integer from min to max inclusive: Math.floor(Math.random() * (max - min + 1)) + min, so a dice roll is Math.floor(Math.random() * 6) + 1. Math.random isn't secure, so don't use it for tokens or passwords.",
          },
          {
            question:
              "What are some common Math methods?",
            answer:
              "Math.max and Math.min return the largest and smallest of their arguments, so use spread for arrays: Math.max(...nums). Math.sqrt returns a square root, Math.abs an absolute value, Math.pow a power (the same as **), and Math.PI is pi.",
          },
          {
            question:
              "What does the remainder operator % do, and what is it used for?",
            answer:
              "a % b returns the remainder after dividing a by b, so 7 % 3 is 1. Common uses are checking whether a number is even (n % 2 === 0), doing something every nth iteration (i % 3 === 0) and wrapping an index around an array (i % arr.length).",
          },
          {
            question:
              "What are numeric separators?",
            answer:
              "Underscores you can put in number literals to make them easier to read, like 1_000_000 or 0.000_001. The engine ignores them, so the value doesn't change. They only work in code: Number('1_000') returns NaN, so they can't appear in strings you parse.",
          },
          {
            question:
              "What is the largest safe integer, and what is BigInt for?",
            answer:
              "Number.MAX_SAFE_INTEGER is 2^53 - 1, about 9 quadrillion. Above it, regular numbers lose precision. BigInt represents integers of any size. You create one by adding n, like 123n, or with BigInt(value). It's used for very large ids and similar values.",
          },
          {
            question:
              "What are the limitations of BigInt?",
            answer:
              "You can't mix BigInts and regular numbers in arithmetic without converting one first; 10n + 1 throws a TypeError. Math methods don't accept BigInts, and division drops the decimal part, so 11n / 3n is 3n. Also 10n == 10 is true, but 10n === 10 is false because the types differ.",
          },
          {
            question:
              "How do you create a Date?",
            answer:
              "new Date() gives the current date and time. You can also pass a date string, like new Date('2025-08-02'); separate parts, like new Date(2025, 7, 2); or a timestamp in milliseconds since 1970. Date.now() returns the current timestamp. ISO strings are the most reliable format to parse.",
          },
          {
            question:
              "What are the common gotchas with JavaScript dates?",
            answer:
              "Months are zero-based, so January is 0 and December is 11, while days of the month start at 1. getDay returns the day of the week, not the day of the month, which is getDate. Dates are also mutable, so setters change the original object.",
          },
          {
            question:
              "How do you read parts of a date, or convert it to a string or a number?",
            answer:
              "getFullYear, getMonth (zero-based), getDate (day of the month), getDay (day of the week) and getHours read the parts of a date. toISOString returns a standard ISO string in UTC, a good format for storing and sending dates. getTime() returns the timestamp in milliseconds.",
          },
          {
            question:
              "How do you calculate the number of days between two dates?",
            answer:
              "Subtracting two dates gives the difference in milliseconds, so divide by the milliseconds in a day: Math.round(Math.abs(date2 - date1) / (1000 * 60 * 60 * 24)). For more complex date math, a library like date-fns is more reliable.",
          },
          {
            question:
              "What is the Intl API?",
            answer:
              "Intl is the built-in internationalization API for formatting values the way a locale expects. Intl.DateTimeFormat formats dates and Intl.NumberFormat formats numbers, currencies and percentages. You pass a locale like 'en-US' or 'de-DE', plus an options object.",
          },
          {
            question:
              "How do you format a number as currency or with units using Intl?",
            answer:
              "new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(1234.5) gives '$1,234.50'. The style can also be 'decimal', 'percent' or 'unit', and minimumFractionDigits and maximumFractionDigits control the decimals.",
          },
          {
            question:
              "How do you format a date for a user's locale?",
            answer:
              "new Intl.DateTimeFormat(locale, options).format(date), or the shortcut date.toLocaleDateString(locale, options). The options choose what to show and how, like { year: 'numeric', month: 'long', day: 'numeric' }, which gives 'August 2, 2025' in en-US. The same code shows '2. August 2025' in de-DE.",
          },
          {
            question:
              "What's the difference between setTimeout and setInterval?",
            answer:
              "setTimeout(fn, delay) runs a function once after a delay in milliseconds, and setInterval(fn, delay) runs it repeatedly, every delay milliseconds. Both return an id that you pass to clearTimeout or clearInterval to cancel them. The delay is a minimum, not a guarantee.",
          },
          {
            question:
              "Why should you clear timers, and when?",
            answer:
              "A timer keeps its callback, and everything it references, in memory until it fires or is cleared. Forgetting to clear an interval when a component unmounts causes memory leaks and callbacks that run on things that no longer exist. In React, clear timers in the useEffect cleanup.",
          },
        ],
      },
      {
        slug: "how-javascript-runs",
        name: "How JavaScript Runs",
        description:
          "What happens behind the scenes: the engine and runtime, JIT compilation, the call stack and heap, execution contexts, memory, garbage collection and copying values.",
        cards: [
          {
            question:
              "What is a JavaScript engine, and what are its main parts?",
            answer:
              "The engine is the program that runs JavaScript, like V8 in Chrome and Node.js. Its two main parts are the call stack, where code is executed, and the heap, where objects are stored. It also handles garbage collection.",
          },
          {
            question:
              "Is JavaScript interpreted or compiled?",
            answer:
              "It's a mix of both, called just-in-time (JIT) compilation. The engine, like V8 in Chrome, compiles the code right before running it instead of ahead of time. It also speeds up the parts that run often, so it's faster than interpreting line by line.",
          },
          {
            question:
              "What's the difference between the JavaScript engine and the runtime?",
            answer:
              "The engine only executes JavaScript. The runtime is the environment around it: in a browser, the engine plus Web APIs like the DOM, fetch and timers, and the event loop. Node.js has the same V8 engine but different APIs, which is why document exists in the browser but not in Node.",
          },
          {
            question:
              "What is an execution context?",
            answer:
              "An execution context is the environment a piece of code runs in. It holds the variables, the scope chain and the value of this. The global one is created first, and every function call creates a new one.",
          },
          {
            question:
              "What is the call stack?",
            answer:
              "The call stack tracks where the program is. Each function call is pushed on top, and when the function returns it's popped off. JavaScript has one call stack, so it does one thing at a time, and infinite recursion overflows it.",
          },
          {
            question:
              "What is a stack overflow, and how do you avoid one?",
            answer:
              "A stack overflow happens when the call stack grows past its limit, almost always from recursion that never reaches its base case. JavaScript throws \"Maximum call stack size exceeded\". The fix is to make sure every recursive path moves toward a base case.",
          },
          {
            question:
              "What does it mean that JavaScript is single-threaded but non-blocking?",
            answer:
              "JavaScript has one thread and one call stack, so it runs one piece of code at a time. It stays non-blocking because slow work like network requests and timers is handed to the browser or Node. When it finishes, the event loop runs its callback once the stack is empty.",
          },
          {
            question:
              "How do primitives and objects differ in memory?",
            answer:
              "A variable holding a primitive holds the value itself, so copies are independent. A variable holding an object holds a reference to it, so copying the variable gives two names for the same object. That's why === compares objects by reference, not contents.",
          },
          {
            question:
              "Is JavaScript pass-by-value or pass-by-reference?",
            answer:
              "JavaScript is always pass-by-value, but for objects the value passed is a reference. So if a function changes a property of an object it received, the caller sees it. If the function reassigns its parameter to a new object, the caller's variable is unaffected.",
          },
          {
            question:
              "What's the difference between a shallow copy and a deep copy?",
            answer:
              "A shallow copy makes a new top-level object, but nested objects are still shared with the original. Spread and slice make shallow copies. A deep copy duplicates everything all the way down; use structuredClone for that.",
          },
          {
            question:
              "How does garbage collection work in JavaScript?",
            answer:
              "Engines use mark-and-sweep. Starting from roots like global variables, the garbage collector marks every object it can reach. Anything unmarked is unreachable, so its memory is freed.",
          },
          {
            question:
              "What is a memory leak in JavaScript, and what causes one?",
            answer:
              "A memory leak is memory that's no longer needed but can't be freed because something still references it. Common causes are event listeners never removed, timers never cleared, and global variables or caches that keep growing.",
          },
          {
            question:
              "How do you prevent and find memory leaks?",
            answer:
              "Remove event listeners and clear timers when you're done, for example in a React useEffect cleanup, and avoid growing global data. To find leaks, take heap snapshots in Chrome DevTools' Memory panel and look for objects that keep growing.",
          },
          {
            question:
              "Why do closures affect memory?",
            answer:
              "A closure keeps a reference to the variables of the scope it was created in. While the function is reachable, those variables can't be garbage collected. That's usually what you want, but a long-lived closure holding a large object it doesn't need causes a leak.",
          },
        ],
      },
      {
        slug: "scope-hoisting-this",
        name: "Scope, Hoisting & this",
        description:
          "How JavaScript decides which variables code can see and when they exist: scope, the scope chain, hoisting, the temporal dead zone, this, and call, apply and bind.",
        cards: [
          {
            question:
              "What is scope, and what kinds of scope does JavaScript have?",
            answer:
              "Scope determines where a variable can be accessed. JavaScript has global scope, function scope for variables inside a function, and block scope for let and const inside curly braces. var ignores block scope.",
          },
          {
            question:
              "What is lexical scoping?",
            answer:
              "Lexical scoping means a variable's scope is decided by where it's written in the code, not where the function is called. An inner function can use the variables of the functions around it. This is what makes closures possible.",
          },
          {
            question:
              "What is the scope chain?",
            answer:
              "When code uses a variable, the engine looks in the current scope, then the parent scope, and so on up to global. That's the scope chain. If it isn't found, you get a ReferenceError. Lookups only go outward, never into a child scope.",
          },
          {
            question:
              "What is variable shadowing?",
            answer:
              "Shadowing is when a variable in an inner scope has the same name as one in an outer scope. Inside the inner scope, the inner variable hides the outer one, because the lookup stops at the first match on the scope chain. It's legal, but it can cause confusing bugs, so linters often warn about it.",
          },
          {
            question:
              "What is hoisting?",
            answer:
              "Hoisting means declarations are available before the line where they're written. Function declarations can be called early, and var is hoisted as undefined. let and const are hoisted too, but reading them early throws a ReferenceError.",
          },
          {
            question:
              "How does hoisting differ for function declarations, var, let, const and function expressions?",
            answer:
              "Function declarations are hoisted with their full definition. var is hoisted as undefined, so reading it early gives undefined. let and const are hoisted but throw a ReferenceError until their line runs. Function expressions follow the rules of the variable holding them.",
          },
          {
            question:
              "What is the temporal dead zone?",
            answer:
              "The stretch of a block between its start and a let/const declaration. Reading the variable there throws a ReferenceError instead of returning undefined.",
          },
          {
            question:
              "Why should you avoid var?",
            answer:
              "var is function-scoped, so a var in a loop or if block leaks out of it. It can be redeclared without an error, and it's hoisted as undefined, which hides bugs from using a variable too early. let and const fix these.",
          },
          {
            question:
              "What is the this keyword?",
            answer:
              "this is a special variable that usually refers to the object a function was called on. For regular functions, its value isn't fixed when the function is written; it's set each time the function is called, depending on how it's called. Arrow functions are the exception: they don't have their own this and use the this of the scope around them.",
          },
          {
            question:
              "What is this in different contexts?",
            answer:
              "In a method call, obj.method(), this is obj. In a plain function call, it's undefined in strict mode. In an arrow function, it comes from the surrounding scope. In a class or constructor called with new, it's the new instance.",
          },
          {
            question:
              "Why does a method lose its this when you pass it as a callback?",
            answer:
              "this is set by how a function is called, not where it's defined. When you pass obj.method as a callback, it's later called without obj, so this is lost. Fix it with obj.method.bind(obj) or an arrow function, () => obj.method().",
          },
          {
            question:
              "Why shouldn't you use an arrow function as an object method?",
            answer:
              "Arrow functions don't have their own this; they take it from the surrounding scope, not from the object. So this.name inside an arrow-function method won't refer to the object. Use regular method syntax for methods.",
          },
          {
            question:
              "What's the difference between call, apply and bind?",
            answer:
              "All three set the value of this for a function. call invokes the function immediately with arguments listed one by one: fn.call(obj, a, b). apply is the same but takes an array: fn.apply(obj, [a, b]). bind doesn't invoke it; it returns a new function with this fixed.",
          },
          {
            question:
              "When do you use bind in practice?",
            answer:
              "Mostly to keep this correct when passing a method as a callback, like an event handler in a class: button.addEventListener('click', this.handleClick.bind(this)). Arrow functions have replaced many uses of bind.",
          },
          {
            question:
              "What is the arguments object?",
            answer:
              "arguments is an array-like object, available inside regular functions, that holds every argument passed to the call, whether or not the function declared parameters for them. It isn't a real array, so it has no map or filter, and arrow functions don't have it. In modern code, rest parameters, function f(...args), replace it with a real array.",
          },
          {
            question:
              "What is the global object?",
            answer:
              "The global object holds globally available values: window in browsers, global in Node.js, and globalThis in both. Top-level var and function declarations in a script become properties on it. Avoid adding to it, since globals can clash between scripts.",
          },
        ],
      },
      {
        slug: "functions-closures-functional-programming",
        name: "Functions, Closures & Functional Programming",
        description:
          "First-class and higher-order functions, callbacks, default parameters, IIFEs, closures, partial application, currying and the core ideas of functional programming.",
        cards: [
          {
            question:
              "What does it mean that functions are first-class in JavaScript?",
            answer:
              "Functions are treated as values, like numbers or objects. You can store them in variables, pass them as arguments and return them from other functions. That's what makes callbacks and higher-order functions possible.",
          },
          {
            question:
              "What is a higher-order function?",
            answer:
              "A higher-order function takes a function as an argument, returns a function, or both. Array methods like map and filter are examples, and so is setTimeout, since it takes a callback.",
          },
          {
            question:
              "What is a callback function, and why are callbacks useful?",
            answer:
              "A callback is a function passed into another function to be called later. It can run right away, like the function you pass to map, or later, like a click handler. Callbacks let you reuse logic: map handles the looping, and you supply what happens to each element.",
          },
          {
            question:
              "Does passing a callback make code asynchronous?",
            answer:
              "No. A callback is just a function passed as an argument; map and forEach call theirs synchronously, straight away. Code only becomes asynchronous when the callback is handed to an asynchronous API, like setTimeout, fetch or an event listener, which runs it later through the event loop.",
          },
          {
            question:
              "How do default parameters work?",
            answer:
              "You set a default in the parameter list, function greet(name = 'Guest'). It's used when the argument is missing or undefined, but not when it's null. Defaults can use earlier parameters, like function price(base, tax = base * 0.1).",
          },
          {
            question:
              "Why would you write a function that returns another function?",
            answer:
              "The returned function remembers the outer function's variables through a closure, so you configure it once and reuse it. For example, const greeter = greeting => name => `${greeting}, ${name}` lets you create sayHello = greeter('Hello'). It's called a function factory.",
          },
          {
            question:
              "How do arrow functions differ from regular functions?",
            answer:
              "Arrow functions have a shorter syntax, like const double = n => n * 2. They don't have their own this, using the one from the surrounding scope, and they can't be used as constructors. That makes them great for callbacks and a poor choice for object methods.",
          },
          {
            question:
              "What is a closure?",
            answer:
              "A closure is a function together with the variables from the scope where it was created. It keeps access to them even after the outer function has returned. For example, a createCounter function can return an inner function that keeps updating its own private count.",
          },
          {
            question:
              "How does a closure work when one function returns another?",
            answer:
              "When the outer function returns the inner one, its call is finished, but the inner function still holds a reference to the outer variables, so it can use them whenever it's called later. Each call to the outer function creates fresh variables, so each returned function has its own private state.",
          },
          {
            question:
              "Can you give an example of a closure you'd see in everyday code?",
            answer:
              "Any callback that uses variables from the function that created it. For example, a function that calls setTimeout(() => console.log(n), 1000) returns right away. A second later, the callback still logs n, because it closed over that function's variables. The variable stays in memory as long as the callback can still use it.",
          },
          {
            question:
              "How would you use a closure to keep data private, such as a counter or a bank balance?",
            answer:
              "Keep the data in a local variable of an outer function and return only the functions that may touch it. For example, function createAccount(start) { let balance = start; return { deposit(n) { balance += n; return balance; } }; }. Outside code can call deposit, but can't read balance directly.",
          },
          {
            question:
              "What are closures used for in practice?",
            answer:
              "Data privacy, like a counter only its inner functions can change. Function factories, where a returned function remembers its setup. And callbacks and event handlers, which remember the variables around them when they run later.",
          },
          {
            question:
              "What's the classic closure bug with var in a loop?",
            answer:
              "for (var i = 0; i < 3; i++) setTimeout(() => console.log(i), 0) logs 3, 3, 3. var creates a single i for the whole function, and the callbacks only run after the loop has finished, so they all see its final value. Using let fixes it, because let creates a new binding for each iteration, so each callback closes over its own i and logs 0, 1, 2.",
          },
          {
            question:
              "What is an IIFE, and why was it used?",
            answer:
              "An Immediately Invoked Function Expression is a function that runs as soon as it's defined: (function () { ... })(). It was used to create a private scope so variables didn't leak into the global scope. Today let, const and modules do that job, so IIFEs are rare.",
          },
          {
            question:
              "What is partial application?",
            answer:
              "Partial application creates a new function by presetting some of an existing function's arguments. For example, const addVAT = addTax.bind(null, 0.23) gives a function that only needs the amount. It makes specialized functions from general ones.",
          },
          {
            question:
              "What is currying?",
            answer:
              "Currying turns a function that takes several arguments into a chain of functions that each take one: add(a, b) becomes add(a)(b). Each call returns a function that remembers the earlier arguments through a closure. It makes presetting arguments easy, like const add5 = add(5).",
          },
          {
            question:
              "What's the difference between currying and partial application?",
            answer:
              "Currying turns a function into a chain of one-argument functions: add(1)(2)(3). Partial application presets some arguments and returns a function that takes the rest: add.bind(null, 10). Both rely on closures.",
          },
          {
            question:
              "What is function composition?",
            answer:
              "Composition combines simple functions so the output of one becomes the input of the next, building a more complex transformation. A pipe helper applies them left to right: pipe(trim, toLowerCase, removeSpaces)(input). It works best with small, pure, single-argument functions, which is why it's often paired with currying.",
          },
          {
            question:
              "What are the programming paradigms JavaScript supports?",
            answer:
              "JavaScript is multi-paradigm. Procedural code is a sequence of steps and functions. Object-oriented code models data as objects, using prototypes or classes. Functional code uses pure functions and immutable data. Most real codebases mix them.",
          },
          {
            question:
              "What's the difference between imperative and declarative programming?",
            answer:
              "Imperative code tells the computer how to do something step by step, like a for loop that pushes doubled values into a new array. Declarative code describes what you want, like arr.map(n => n * 2). React is declarative: you describe the UI and React updates the DOM.",
          },
          {
            question:
              "What is functional programming?",
            answer:
              "Functional programming builds programs from pure functions, immutable data and no side effects. Instead of changing state step by step, you transform data by chaining functions like map, filter and reduce. It's easier to test, since output depends only on input.",
          },
          {
            question:
              "What is a pure function?",
            answer:
              "A pure function always returns the same output for the same input and has no side effects, meaning it doesn't change anything outside itself. That makes it predictable and easy to test. To keep a function pure, don't mutate its inputs; return new values instead.",
          },
          {
            question:
              "What are side effects?",
            answer:
              "A side effect is anything a function does besides returning a value, like changing an outside variable, updating the DOM, logging or making an HTTP request. Programs need them, so the goal is to keep most logic pure and isolate the effects, as useEffect does in React.",
          },
          {
            question:
              "What is immutability, and how do you work with immutable data in JavaScript?",
            answer:
              "Immutability means never changing data in place; you create an updated copy instead. In JavaScript you use spread, { ...user, name } and [...items, newItem], or non-mutating methods like map and filter. React detects changes by comparing references, so it relies on this.",
          },
        ],
      },
      {
        slug: "oop-principles-prototypes",
        name: "OOP Principles & Prototypes",
        description:
          "The four principles of object-oriented programming and how JavaScript implements objects through prototypes, constructor functions and the prototype chain.",
        cards: [
          {
            question:
              "What is object-oriented programming?",
            answer:
              "OOP organizes code around objects, which bundle data (properties) with the behavior that works on it (methods). Objects can model things like a user or a bank account. It keeps code organized and reusable as it grows.",
          },
          {
            question:
              "What are the four principles of OOP?",
            answer:
              "Abstraction: hide complex details and expose only what's needed. Encapsulation: keep internal state private and change it only through methods. Inheritance: a child class reuses a parent's properties and methods. Polymorphism: different classes respond to the same method call in their own way.",
          },
          {
            question:
              "What is abstraction?",
            answer:
              "Abstraction means hiding implementation details behind a simple interface, so you can use something without knowing how it works. You call fetch without knowing how the browser does it. A good class exposes a few clear methods and hides the logic behind them.",
          },
          {
            question:
              "What is encapsulation, and why does it matter?",
            answer:
              "Encapsulation keeps an object's internal data private and exposes a public interface for working with it. Outside code can't put the object into an invalid state, and you can change the internals later without breaking users. In JavaScript classes, # makes a field private.",
          },
          {
            question:
              "What is inheritance?",
            answer:
              "Inheritance lets a child class reuse the properties and methods of a parent class and add its own. For example, Student extends Person and adds a course. It keeps code DRY, but deep chains get rigid, so many developers prefer composition.",
          },
          {
            question:
              "What is polymorphism?",
            answer:
              "Polymorphism means different objects respond to the same method call in their own way. For example, Animal has speak(), and Dog and Cat each implement it differently. Code that calls animal.speak() works with any of them.",
          },
          {
            question:
              "How do classical and prototypal inheritance differ?",
            answer:
              "In classical OOP, like Java, classes are blueprints and objects are copies built from them. In JavaScript, objects link to a prototype object and look things up on it when they don't have them. Methods are shared, not copied, and ES6 classes are syntax on top of this.",
          },
          {
            question:
              "How does prototypal inheritance work in JavaScript?",
            answer:
              "Every object has a link to another object, its prototype. When you access a property, JavaScript checks the object, then its prototype, then that one's prototype, until it finds it or reaches null. That's why every array can call map: it lives on Array.prototype.",
          },
          {
            question:
              "What is the prototype chain?",
            answer:
              "The prototype chain is the series of links from an object to its prototype, then that prototype's prototype, and so on. For an array it goes array, then Array.prototype, then Object.prototype, then null. Property lookups walk up this chain.",
          },
          {
            question:
              "What's the difference between prototype and __proto__?",
            answer:
              "prototype is a property on constructor functions and classes: it's the object that instances created with new will use as their prototype. __proto__ is on every object and points to its actual prototype. So [].__proto__ === Array.prototype. __proto__ is legacy; use Object.getPrototypeOf.",
          },
          {
            question:
              "What is an own property, and how do you check for one?",
            answer:
              "An own property is defined directly on an object, not inherited through its prototype. Object.hasOwn(obj, 'key') returns true only for own properties, while the in operator also returns true for inherited ones.",
          },
          {
            question:
              "What are the ways to create objects that share a prototype?",
            answer:
              "There are three. Constructor functions called with new, with methods on the prototype. ES6 classes, which do the same with cleaner syntax and are the modern standard. And Object.create(proto), which makes an object with a given prototype directly.",
          },
          {
            question:
              "What is a constructor function?",
            answer:
              "A constructor function is a regular function called with new to create objects. By convention its name is capitalized, like function Person(name) { this.name = name; }. Inside it, this is the new object, and shared methods go on Person.prototype.",
          },
          {
            question:
              "What happens when you call a function with new?",
            answer:
              "Four steps. A new empty object is created. Its prototype is set to the constructor's prototype property. The constructor runs with this pointing to the new object. Then the new object is returned automatically.",
          },
          {
            question:
              "Why put methods on the prototype instead of inside the constructor?",
            answer:
              "A method defined inside the constructor, like this.greet = function () {}, creates a new copy of the function for every instance, which wastes memory. A method on the prototype exists once and is shared by all instances. Class methods go on the prototype automatically.",
          },
          {
            question:
              "How does Object.create work, and when would you use it?",
            answer:
              "Object.create(proto) creates a new object whose prototype is proto, without a constructor or new. It gives you direct control over inheritance. Object.create(null) makes an object with no prototype at all, useful as a clean dictionary.",
          },
          {
            question:
              "How do you implement inheritance with constructor functions?",
            answer:
              "In the child constructor, call the parent with the child's this: Parent.call(this, name). Then link the prototypes: Child.prototype = Object.create(Parent.prototype). Classes with extends and super do all of this for you.",
          },
          {
            question:
              "Why is extending built-in prototypes like Array.prototype discouraged?",
            answer:
              "Adding methods to a built-in prototype affects every array or object in the program, including libraries. If JavaScript later adds a method with the same name but different behavior, things can break. Write a standalone utility function instead.",
          },
          {
            question:
              "Why do objects lose their methods when stored as JSON, for example in localStorage?",
            answer:
              "JSON only stores plain data, so methods are lost when you stringify. When you parse it back, you get plain objects, not instances of your class. To fix this, recreate the instances after loading, for example by passing the parsed data to the class constructor.",
          },
        ],
      },
      {
        slug: "classes-inheritance",
        name: "Classes & Inheritance",
        description:
          "ES6 classes in depth: how they relate to prototypes, getters and setters, static members, public and private fields, inheritance with extends and super, and method chaining.",
        cards: [
          {
            question:
              "What are ES6 classes, and how do they relate to prototypes?",
            answer:
              "Classes are cleaner syntax over JavaScript's prototype system, not a new inheritance model. A class creates a constructor function, and the methods in its body go on the prototype. Instances still share methods through the prototype chain.",
          },
          {
            question:
              "How do classes differ from constructor functions?",
            answer:
              "Classes must be called with new, or they throw an error. They always run in strict mode, and they support extends, super and private fields. They're also not usable before their declaration, unlike function declarations.",
          },
          {
            question:
              "Are classes hoisted?",
            answer:
              "Class declarations are hoisted but not initialized, like let and const, so using a class before its declaration throws a ReferenceError. That's different from function declarations, which can be called before they appear. Class expressions, like const Person = class {}, follow the rules of the variable holding them.",
          },
          {
            question:
              "What are getters and setters?",
            answer:
              "Getters and setters are methods that look like properties. A getter, get fullName() {}, runs when the property is read, useful for computed values. A setter, set email(value) {}, runs on assignment, useful for validating input. Store the real value under another name, like #email, or the setter calls itself forever.",
          },
          {
            question:
              "What is a static method?",
            answer:
              "A static method belongs to the class itself, not its instances, so you call it on the class, like Array.from() or User.fromJSON(data). It's defined with the static keyword and used for helpers and factory methods that don't need a particular instance.",
          },
          {
            question:
              "What are public and private class fields?",
            answer:
              "Fields are properties declared at the top of a class body, like count = 0;. Public fields are created on each instance. Private fields start with #, like #balance = 0, and can only be used inside the class; using one outside is a syntax error.",
          },
          {
            question:
              "How do you get real privacy in a JavaScript class, and how was it done before private fields?",
            answer:
              "Since ES2022, the # prefix creates truly private fields and methods. Before that, developers used a leading underscore like _balance, which was only a convention and still accessible. Real privacy needed closures that kept data in variables inside the constructor.",
          },
          {
            question:
              "How do you implement inheritance with classes?",
            answer:
              "Use extends to set up the prototype chain: class Student extends Person. In the child's constructor, call super(...) with the parent's arguments before using this. If the child doesn't need its own constructor, you can leave it out, and the parent's constructor is called automatically with the same arguments.",
          },
          {
            question:
              "Why must you call super() before using this in a child class's constructor?",
            answer:
              "In a derived class, the parent's constructor is what creates and initializes the object. Until super() runs, this doesn't exist yet, so accessing it throws a ReferenceError. Calling super first also sets up the parent's properties, so the child can build on them.",
          },
          {
            question:
              "How do you override a parent method and still use the parent's version?",
            answer:
              "Define a method with the same name in the child class, and it's found first on the prototype chain. To extend the parent's behavior instead of replacing it, call super.methodName() inside it, then add your own code.",
          },
          {
            question:
              "What does instanceof check?",
            answer:
              "obj instanceof Class returns true if Class.prototype appears anywhere in obj's prototype chain. So a Student instance is an instanceof Student, Person and Object.",
          },
          {
            question:
              "How do you keep this correct when passing a class method as an event handler?",
            answer:
              "Passed as an event handler, the method loses its this. Fix it by binding it in the constructor, this.handleClick = this.handleClick.bind(this), or by defining it as an arrow function class field, handleClick = () => {}, which always uses the instance.",
          },
          {
            question:
              "What is method chaining in a class, and how do you enable it?",
            answer:
              "Method chaining calls several methods on the same object in one expression, like account.deposit(100).withdraw(30). To enable it, each method returns this. It's common in builder patterns and query builders.",
          },
          {
            question:
              "What is composition, and why is it often preferred over inheritance?",
            answer:
              "Composition builds objects from smaller, independent pieces of behavior instead of inheriting from a parent class. Inheritance creates tight coupling, and deep hierarchies get hard to change. With composition, each object gets only the behaviors it needs, like separate canFly and canSwim helpers. React works this way.",
          },
        ],
      },
      {
        slug: "the-dom",
        name: "The DOM",
        description:
          "What the DOM is and how to select, create, insert, change and remove elements, work with classes, styles and attributes, traverse the tree, and store data in the browser.",
        cards: [
          {
            question:
              "What is the DOM?",
            answer:
              "The Document Object Model is the browser's tree-shaped representation of an HTML page, with a node for every element and piece of text. JavaScript uses it to read and change the page. It's provided by the browser, not the JavaScript language, which is why Node.js has no document.",
          },
          {
            question:
              "What types of nodes are in the DOM, and how are they related?",
            answer:
              "The main node types are Document (the root), Element, Text and Comment. They form a hierarchy: a button element inherits from HTMLElement, then Element, then Node. That's why every element gets methods like querySelector and addEventListener.",
          },
          {
            question:
              "What's the difference between querySelector, querySelectorAll and the getElementsBy methods?",
            answer:
              "querySelector returns the first element matching a CSS selector, and querySelectorAll returns all matches. getElementById returns one element by id. querySelector is the most flexible, since it accepts any CSS selector.",
          },
          {
            question:
              "What's the difference between a NodeList and an HTMLCollection?",
            answer:
              "An HTMLCollection, from getElementsByClassName, is live: it updates automatically when the DOM changes. The NodeList from querySelectorAll is a static snapshot. Neither is a real array, so use Array.from or spread to get map and filter.",
          },
          {
            question:
              "What's the difference between textContent, innerText and innerHTML?",
            answer:
              "textContent gets or sets the plain text of an element. innerText returns only the visible text, taking CSS into account. innerHTML gets or sets HTML markup. Never put user input into innerHTML, since it can run injected scripts (XSS); use textContent instead.",
          },
          {
            question:
              "How do you read and set the value of a form input?",
            answer:
              "Use the value property, input.value, not textContent, since form fields keep their current value separately from their text content. For checkboxes and radio buttons, use checked. value is always a string, so convert it with Number() when you need a number.",
          },
          {
            question:
              "How do you create elements and add them to the page?",
            answer:
              "Create one with document.createElement('div'), set its content and classes, then insert it. append adds it as the last child and prepend as the first, while before and after insert it as a sibling. Inserting an element that's already on the page moves it.",
          },
          {
            question:
              "What is insertAdjacentHTML, and what are its positions?",
            answer:
              "el.insertAdjacentHTML(position, html) parses an HTML string and inserts it relative to an element, without replacing existing content like innerHTML does. The positions are 'beforebegin', 'afterbegin', 'beforeend' and 'afterend'. Escape any user data first to avoid XSS.",
          },
          {
            question:
              "How do you render a list of items from data into the DOM efficiently?",
            answer:
              "Build all the markup first and insert it once, rather than inserting each item separately, which causes more layout work. For example, map the data to HTML strings with template literals, join them and use insertAdjacentHTML. Escape user data to avoid XSS.",
          },
          {
            question:
              "How do you remove an element from the DOM?",
            answer:
              "Call el.remove(). Removing an element also removes its children. If your code still holds a reference to it in a variable, it stays in memory.",
          },
          {
            question:
              "How do you add, remove and toggle CSS classes?",
            answer:
              "Use classList: add('active'), remove('active'), toggle('active') and contains('active'), which returns a boolean. Avoid setting className directly, since it replaces every class on the element. Toggling classes is usually cleaner than setting inline styles from JavaScript.",
          },
          {
            question:
              "How do you read and change an element's styles?",
            answer:
              "el.style.backgroundColor = 'red' sets an inline style, using camelCase names. But el.style only reads inline styles, not those from stylesheets. To read the style the browser actually applies, use getComputedStyle(el).",
          },
          {
            question:
              "What are CSS custom properties, and how do you change them from JavaScript?",
            answer:
              "CSS custom properties, or CSS variables, are values defined once, usually on :root, like --color-primary: #5ec576;, and reused with var(--color-primary). JavaScript can change them at runtime: document.documentElement.style.setProperty('--color-primary', 'orangered'). It's a common way to implement themes.",
          },
          {
            question:
              "How do you work with attributes?",
            answer:
              "getAttribute('name') reads an attribute, setAttribute('name', 'value') sets one, removeAttribute removes it and hasAttribute checks for it. Standard attributes like id and src are also available as properties, but img.src returns the full URL while getAttribute('src') returns what's written in the HTML.",
          },
          {
            question:
              "What are data attributes?",
            answer:
              "Data attributes are custom attributes starting with data-, like data-user-id=\"42\", for storing extra information on HTML elements. JavaScript reads them through dataset, in camelCase: el.dataset.userId. Values are always strings.",
          },
          {
            question:
              "How do you move around the DOM tree from an element?",
            answer:
              "Going down, children gives the child elements. Going up, parentElement gives the parent and closest(selector) finds the nearest matching ancestor. Sideways, previousElementSibling and nextElementSibling give the neighbors.",
          },
          {
            question:
              "What does closest do, and why is it useful?",
            answer:
              "el.closest(selector) searches upward, starting with the element itself, and returns the first element that matches the selector, or null. It's essential for event delegation: when a click lands on an icon inside a button, e.target.closest('.btn') finds the button.",
          },
          {
            question:
              "How do you scroll to an element smoothly?",
            answer:
              "el.scrollIntoView({ behavior: 'smooth' }) is the simplest way. Setting scroll-behavior: smooth on the html element in CSS also makes anchor links scroll smoothly without any JavaScript.",
          },
          {
            question:
              "What is application state, and why keep it separate from the DOM?",
            answer:
              "State is all the data an app needs about its current situation, like the logged-in user or the items in a cart. Keep it in JavaScript and render the DOM from it, so there's one source of truth. Reading values back from the DOM leads to bugs. This is the core idea behind React.",
          },
          {
            question:
              "What is localStorage, and what are its limitations?",
            answer:
              "localStorage stores key-value pairs in the browser that persist across reloads, using setItem and getItem. It only stores strings, so use JSON.stringify and JSON.parse for objects. It holds about 5MB, and any script on the page can read it, so never store tokens there.",
          },
          {
            question:
              "What's the difference between localStorage, sessionStorage and cookies?",
            answer:
              "localStorage persists until it's cleared. sessionStorage has the same API but is cleared when the tab closes. Cookies are small, are sent to the server with every request, and can be marked HttpOnly so JavaScript can't read them, which makes them safer for session tokens.",
          },
        ],
      },
      {
        slug: "dom-events",
        name: "DOM Events",
        description:
          "How browser events work: listeners, capturing and bubbling, event delegation, Intersection Observer, debouncing, page lifecycle events, and loading scripts with defer and async.",
        cards: [
          {
            question:
              "What is an event, and how do you listen for one?",
            answer:
              "An event is a signal that something happened on the page, like a click or a form submit. You listen with el.addEventListener('click', handler), and the handler receives an event object describing what happened. Unlike onclick, you can attach several handlers to the same event.",
          },
          {
            question:
              "How do you remove an event listener, and why does it need the same function?",
            answer:
              "Call el.removeEventListener('click', handler) with the same event type and the same function you passed to addEventListener. An inline arrow function can't be removed this way, because writing it again creates a new function. Keep the handler in a variable.",
          },
          {
            question:
              "What is event propagation?",
            answer:
              "When an event happens, it travels through the DOM in three phases: capturing goes down from the document to the target, then the target phase, then bubbling goes back up through every ancestor. Listeners run during bubbling by default, so a click on a button also triggers its parents' click listeners.",
          },
          {
            question:
              "What's the difference between event bubbling and capturing?",
            answer:
              "Capturing runs from the top of the DOM down to the target, and bubbling runs from the target back up. Listeners respond during bubbling by default. Bubbling is what makes event delegation possible.",
          },
          {
            question:
              "What's the difference between e.target and e.currentTarget?",
            answer:
              "e.target is the element where the event originally happened, like an icon inside the button. e.currentTarget is the element whose listener is running, the one you called addEventListener on. They differ when the event bubbles up from a child.",
          },
          {
            question:
              "What does stopPropagation do, and when should you use it?",
            answer:
              "e.stopPropagation() stops an event from bubbling up, so listeners on ancestors don't run. Use it sparingly, because it can break other code that relies on bubbling, like event delegation. Checking e.target in the parent's handler is often better.",
          },
          {
            question:
              "What does preventDefault do?",
            answer:
              "e.preventDefault() stops the browser's default action for an event, like a form submitting and reloading the page or a link navigating. It doesn't stop propagation. It's standard in submit handlers where JavaScript handles the submission.",
          },
          {
            question:
              "What is event delegation?",
            answer:
              "Event delegation attaches one listener to a common parent instead of one on every child. Because events bubble, a click on any child reaches the parent, and you find which child was clicked with e.target.closest('.item'). If that returns null, return early.",
          },
          {
            question:
              "Why use event delegation?",
            answer:
              "It's more efficient, since one listener replaces possibly hundreds. More importantly, it handles elements added to the DOM later, because their events still bubble up to the parent. It's the standard approach for lists and dynamically rendered content.",
          },
          {
            question:
              "How would you build a tabbed component in plain JavaScript?",
            answer:
              "Give each tab a data attribute pointing to its panel, like data-tab=\"2\". Attach one click listener to the tab container and use e.target.closest('.tab') to find the clicked tab. Remove the active class from all tabs and panels, then add it to the clicked tab and its panel. CSS shows only the active panel.",
          },
          {
            question:
              "What are debouncing and throttling?",
            answer:
              "Both limit how often a function runs for frequent events. Debouncing waits until the events stop for a set time, then runs once, which suits search-as-you-type. Throttling runs the function at most once per interval, which suits scroll and resize handlers.",
          },
          {
            question:
              "What is the Intersection Observer API?",
            answer:
              "It runs a callback when an element enters or leaves the viewport, without listening to scroll events. You create new IntersectionObserver(callback, options) and call observer.observe(el). The threshold option sets how much of the element must be visible to trigger it.",
          },
          {
            question:
              "Why use Intersection Observer instead of the scroll event?",
            answer:
              "The scroll event fires many times per second, and doing calculations on each one can make scrolling janky. Intersection Observer only calls your code when an element crosses the threshold you set. It's used for lazy loading images, revealing sections and infinite scroll.",
          },
          {
            question:
              "How do you lazy load images?",
            answer:
              "The simplest way is to add loading=\"lazy\" to the img tag, so the browser waits to load the image until it's near the viewport. For more control, keep the real URL in data-src and use Intersection Observer to copy it into src when the image enters the viewport.",
          },
          {
            question:
              "How would you build a sticky navigation bar?",
            answer:
              "The simplest way is CSS position: sticky. If you need to add a class once the user scrolls past a section, observe that section with Intersection Observer. When it stops intersecting, add the sticky class, and remove it when it intersects again. This avoids scroll listeners.",
          },
          {
            question:
              "What's the difference between DOMContentLoaded and load?",
            answer:
              "DOMContentLoaded fires when the HTML is parsed and the DOM is built, without waiting for images. load fires when everything, including images and stylesheets, has finished loading. Use DOMContentLoaded to start code that needs the DOM.",
          },
          {
            question:
              "What is the beforeunload event used for?",
            answer:
              "beforeunload fires on window just before the user leaves the page. Calling e.preventDefault() makes the browser show a generic \"Leave site?\" confirmation, which is useful for warning about unsaved changes. Browsers don't let you customize the message.",
          },
          {
            question:
              "What's the difference between a regular script, async and defer?",
            answer:
              "A regular script stops HTML parsing while it downloads and runs. async downloads during parsing but runs as soon as it arrives, in any order. defer downloads during parsing and runs after the HTML is parsed, in order. Use defer for app code and async for independent scripts like analytics.",
          },
        ],
      },
      {
        slug: "callbacks-promises-fetch",
        name: "Callbacks, Promises & Fetch",
        description:
          "Synchronous versus asynchronous code, AJAX, and handling async results with callbacks, promises and the Fetch API, including errors.",
        cards: [
          {
            question:
              "What's the difference between synchronous and asynchronous code?",
            answer:
              "Synchronous code runs line by line, and each line waits for the previous one, so a slow task blocks everything after it. Asynchronous code starts a long task, like a network request, and lets the rest keep running; the result is handled later. JavaScript relies on this to stay responsive.",
          },
          {
            question:
              "What is AJAX?",
            answer:
              "AJAX means requesting data from a server in the background and updating part of the page without a full reload. Despite the name, modern APIs usually send JSON, not XML. Today you do it with the Fetch API or a library like Axios.",
          },
          {
            question:
              "What was callback hell, and how was it solved?",
            answer:
              "Callback hell is deeply nested callbacks, where each async step runs inside the previous one's callback. The code drifts to the right and is hard to read. Promises fixed it by letting you chain steps, and async/await made it read like synchronous code.",
          },
          {
            question:
              "What's the difference between a callback, a promise and async/await?",
            answer:
              "They're three ways to handle the result of async work. A callback is a function called when the work finishes, and nesting them gets messy. A promise is an object for the eventual result that you chain with then and catch. async/await is syntax over promises that reads like normal code. I use async/await by default.",
          },
          {
            question:
              "What is a promise?",
            answer:
              "A promise is an object that represents the eventual result of an async operation, a placeholder for a value that isn't ready yet. It ends up either fulfilled with a value or rejected with an error. You handle it with then and catch, or with await.",
          },
          {
            question:
              "What are the states of a promise?",
            answer:
              "There are three: pending while the operation is in progress, fulfilled when it succeeded with a value, and rejected when it failed with an error. Once it's fulfilled or rejected, it can't change.",
          },
          {
            question:
              "How do then, catch and finally work?",
            answer:
              "then runs when the promise is fulfilled and receives the value. catch runs when it's rejected, or when an earlier step throws. finally runs either way, so it's good for cleanup like hiding a loading spinner. Each returns a new promise, which makes chaining possible.",
          },
          {
            question:
              "How does promise chaining work?",
            answer:
              "Every then returns a new promise. If its callback returns a value, the next then receives it; if it returns a promise, the chain waits for it. That gives you sequential steps without nesting: fetch(url).then(res => res.json()).then(data => ...). One catch at the end handles errors from any step.",
          },
          {
            question:
              "What happens to a promise rejection that's never caught?",
            answer:
              "It becomes an unhandled promise rejection. The browser logs an error, and recent versions of Node.js crash the process. Always end a chain with catch, or wrap awaits in try/catch.",
          },
          {
            question:
              "What is the Fetch API, and how do you use it?",
            answer:
              "fetch(url, options) makes an HTTP request and returns a promise that resolves to a Response. To read the body, call res.json() or res.text(), which return another promise. For a POST, pass options: fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) }).",
          },
          {
            question:
              "Does fetch reject when the server returns a 404 or a 500?",
            answer:
              "No. fetch only rejects on network failures, like being offline. A 404 or 500 still counts as a successful response, so you check it yourself: if (!res.ok) throw new Error(`Request failed: ${res.status}`). Throwing inside then sends it to your catch.",
          },
          {
            question:
              "What does res.json() do?",
            answer:
              "It reads the response body and parses it as JSON. It returns a promise because the body may still be arriving. It rejects if the body isn't valid JSON, for example when a server returns an HTML error page.",
          },
          {
            question:
              "How do you create a promise yourself?",
            answer:
              "Use the Promise constructor: new Promise((resolve, reject) => { ... }). Call resolve(value) when the operation succeeds and reject(error) when it fails. For example, a sleep helper: const wait = ms => new Promise(resolve => setTimeout(resolve, ms)).",
          },
          {
            question:
              "What is promisifying?",
            answer:
              "Promisifying converts a callback-based function into one that returns a promise, so you can use then or await with it. You wrap the call in new Promise and call resolve or reject from the original callback. Node has util.promisify for this.",
          },
        ],
      },
      {
        slug: "async-await-event-loop",
        name: "async/await & the Event Loop",
        description:
          "Writing asynchronous code with async/await, handling errors, running promises in parallel with the Promise combinators, and how the event loop schedules tasks and microtasks.",
        cards: [
          {
            question:
              "What do async and await do?",
            answer:
              "An async function always returns a promise. Inside it, await pauses that function until a promise settles, then gives you the value or throws the error. Only the async function pauses, not the whole program. It makes async code read like synchronous code.",
          },
          {
            question:
              "How do you handle errors with async/await?",
            answer:
              "Wrap the awaited calls in try/catch: a rejected promise makes await throw, so the catch block gets the error, and finally handles cleanup. If you catch an error only to log it, rethrow it so callers know the operation failed.",
          },
          {
            question:
              "How do you get the result of an async function from code that isn't async?",
            answer:
              "An async function returns a promise, so const data = getData() gives you a pending promise. Outside an async function, use then and catch: getData().then(data => ...). Or use top-level await in an ES module.",
          },
          {
            question:
              "What's wrong with awaiting several independent requests one after another?",
            answer:
              "Each await waits for the previous one, so three independent one-second requests take three seconds. Start them together with Promise.all([getA(), getB(), getC()], which takes about as long as the slowest. Only await in sequence when one request depends on the previous result.",
          },
          {
            question:
              "How do you run async operations one at a time in a loop?",
            answer:
              "Use await inside a for...of loop: for (const id of ids) { await save(id); }, so each iteration waits for the previous one. Don't use forEach for this, because it doesn't wait for async callbacks. For independent operations, use Promise.all(ids.map(save)).",
          },
          {
            question:
              "What does Promise.all do?",
            answer:
              "Promise.all takes an array of promises and returns a promise that fulfills with an array of their results, in the same order, once all have fulfilled. It rejects as soon as any one rejects. Use it when you need every result to continue.",
          },
          {
            question:
              "What's the difference between Promise.all, allSettled, race and any?",
            answer:
              "all fulfills when every promise fulfills and rejects on the first failure. allSettled waits for all of them and reports each success or failure, never rejecting. race settles as soon as the first promise settles. any fulfills with the first success and ignores failures.",
          },
          {
            question:
              "When would you use Promise.allSettled instead of Promise.all?",
            answer:
              "When the operations are independent and you want every result even if some fail. For example, loading several dashboard widgets: one failed request shouldn't stop the others from showing. allSettled tells you the outcome of each one.",
          },
          {
            question:
              "When would you use Promise.race?",
            answer:
              "The classic use is a timeout: race the real request against a promise that rejects after a few seconds, so if the request is too slow, the timeout wins. The losing request isn't cancelled, though. To actually cancel a fetch, use an AbortController.",
          },
          {
            question:
              "What is JavaScript's concurrency model?",
            answer:
              "JavaScript has a single thread and one call stack, and handles concurrency with the event loop. Slow work like timers and network requests is handed off to the browser. When it finishes, its callback waits in a queue, and the event loop runs it once the call stack is empty.",
          },
          {
            question:
              "What is the event loop?",
            answer:
              "The event loop decides what runs next. When the call stack is empty, it first runs all the promise callbacks (the microtask queue), then takes the next task, like a timer or event callback, and the cycle repeats.",
          },
          {
            question:
              "What's the difference between the task queue and the microtask queue?",
            answer:
              "The task queue holds callbacks from timers and DOM events. The microtask queue holds promise callbacks, including the code after an await. Microtasks have priority: the whole microtask queue runs before the next task, so a promise callback always runs before a setTimeout(fn, 0) callback.",
          },
          {
            question:
              "In what order does this log: console.log(1); setTimeout(() => console.log(2), 0); Promise.resolve().then(() => console.log(3)); console.log(4);",
            answer:
              "1, 4, 3, 2. The synchronous logs run first, 1 then 4. Once the call stack is empty, the event loop runs the microtask queue, so the promise callback logs 3. Only then does it take the timer callback from the task queue and log 2, even though its delay was 0.",
          },
          {
            question:
              "What does setTimeout(fn, 0) do, and why isn't it immediate?",
            answer:
              "It schedules fn to run after the current synchronous code finishes and after any pending promise callbacks, so the code after it always runs first. The delay is a minimum, not a guarantee: if the call stack is busy, the callback waits.",
          },
          {
            question:
              "Why do long-running synchronous tasks freeze the page, and how do you avoid that?",
            answer:
              "The browser renders the page and handles clicks on the same thread that runs JavaScript. While a long loop or heavy calculation runs, nothing else can happen, so the page freezes. Move heavy work to a Web Worker, or split it into smaller chunks.",
          },
          {
            question:
              "What is a stack trace?",
            answer:
              "A stack trace is the list of function calls on the call stack when an error was thrown, with file names and line numbers. The top line is where the error happened, and the lines below show what called it. You can read it from error.stack or in the console.",
          },
          {
            question:
              "What are try, catch and finally for?",
            answer:
              "try/catch lets you run code that might throw and handle the error instead of crashing. If anything in try throws, execution jumps to catch, which receives the error. finally runs afterward either way, so it's good for cleanup like hiding a spinner.",
          },
          {
            question:
              "How do you throw and handle custom errors?",
            answer:
              "throw new Error('message') stops the function and passes the error up the call stack until a try/catch handles it. You can make custom types by extending Error, like class NotFoundError extends Error, and check them with instanceof. Throw Error objects, not strings, so you keep the stack trace.",
          },
        ],
      },
      {
        slug: "modules-npm-build-tools",
        name: "Modules, npm & Build Tools",
        description:
          "Organizing code into ES modules, CommonJS, npm and package.json, and what bundlers, transpilers and polyfills do to prepare code for production.",
        cards: [
          {
            question:
              "What is a module, and why split code into modules?",
            answer:
              "A module is a reusable piece of code in its own file, with its own scope. It exports what others can use and imports what it needs. Modules keep code organized, hide details behind a public API and avoid clashes between global variables.",
          },
          {
            question:
              "What are ES modules, and how do they differ from regular scripts?",
            answer:
              "ES modules are JavaScript's built-in module system, using import and export. Unlike regular scripts, their top-level variables stay inside the module instead of becoming globals, and they run in strict mode. In the browser you load one with <script type=\"module\">.",
          },
          {
            question:
              "What's the difference between named and default exports?",
            answer:
              "A module can have many named exports, imported by exact name in curly braces: import { add } from './math.js'. It can have one default export, imported under any name: import calc from './math.js'. Many teams prefer named exports because names stay consistent across files.",
          },
          {
            question:
              "How do you rename imports, or import everything from a module?",
            answer:
              "Use as to rename: import { totalPrice as price } from './cart.js' avoids naming clashes. import * as Cart from './cart.js' imports everything into one namespace object, used like Cart.addToCart().",
          },
          {
            question:
              "Are imports copies of the exported values?",
            answer:
              "No. ES module imports are live bindings: they point to the exported variable itself, not a copy. If the exporting module changes an exported let, importers see the new value. Importers can't reassign it.",
          },
          {
            question:
              "How are ES modules loaded?",
            answer:
              "Imports are static, so they're found when the main module is parsed, before any code runs. The modules are downloaded, then each module's code runs once, dependencies first. For loading on demand, use dynamic import(), which returns a promise.",
          },
          {
            question:
              "What is top-level await?",
            answer:
              "Top-level await lets you use await at the top level of an ES module, outside an async function. It pauses that module until the promise settles, and modules that import it wait too, so use it carefully.",
          },
          {
            question:
              "What's the difference between ES modules and CommonJS?",
            answer:
              "CommonJS is Node.js's original module system, using require() and module.exports, and it loads modules synchronously. ES modules use import and export and load asynchronously, which enables tree shaking. ES modules are the standard for new code.",
          },
          {
            question:
              "What was the module pattern?",
            answer:
              "Before ES modules, developers used an IIFE that kept private variables inside and returned an object with only the public functions. The returned functions kept access to the private variables through closures. It gave privacy without polluting the global scope.",
          },
          {
            question:
              "What is npm?",
            answer:
              "npm (Node Package Manager) is a command-line tool and an online registry of open-source packages. It installs packages into node_modules, records them in package.json, and locks exact versions in package-lock.json. It also runs scripts like npm run build.",
          },
          {
            question:
              "What is package.json?",
            answer:
              "package.json is a project's manifest. It lists the project's name, its dependencies and devDependencies, and scripts you run with npm run. npm install installs everything it lists, which is why node_modules doesn't need to be committed.",
          },
          {
            question:
              "What is semantic versioning, and what do ^ and ~ mean in package.json?",
            answer:
              "Semantic versioning is MAJOR.MINOR.PATCH: a major version can break things, a minor adds backward-compatible features and a patch fixes bugs. In package.json, ^1.2.3 allows updates up to the next major version, and ~1.2.3 only allows patch updates.",
          },
          {
            question:
              "What does a build process do for a JavaScript app?",
            answer:
              "It turns development code into optimized files for production. Bundling combines modules into a few files. Transpiling converts modern syntax, TypeScript and JSX into code browsers understand. Minification shrinks the files. Tools like Vite and webpack run these steps.",
          },
          {
            question:
              "What does a bundler do, and why do we still use one?",
            answer:
              "A bundler starts from an entry file, follows every import and combines the modules into a few optimized files. It also removes unused code and minifies. Browsers support modules natively, but loading hundreds of small files is slow, so bundling still helps performance.",
          },
          {
            question:
              "What is tree shaking?",
            answer:
              "Tree shaking is removing code that's never used from the final bundle. Because ES module imports and exports are static, a bundler can see which exports are actually used and drop the rest.",
          },
          {
            question:
              "What is hot module replacement?",
            answer:
              "Hot module replacement (HMR) swaps a changed module into the running app during development without a full page reload. That keeps the app's current state, like form inputs, so you see changes instantly. Vite provides it.",
          },
          {
            question:
              "What's the difference between transpiling and polyfilling?",
            answer:
              "Transpiling converts new syntax into older syntax that does the same thing, like arrow functions into regular functions; Babel is the classic tool. Polyfilling adds code that implements missing features, like Promise, in older browsers. Transpiling can't create new APIs.",
          },
          {
            question:
              "How do you control which browsers your build supports?",
            answer:
              "With a browserslist configuration, in package.json or a .browserslistrc file, using queries like \"> 0.5%, last 2 versions\". Tools like Babel and Autoprefixer read it to decide what to transpile. Targeting only modern browsers gives smaller bundles.",
          },
          {
            question:
              "What are environment variables in a frontend project, and what's the catch?",
            answer:
              "They hold configuration that differs per environment, like the API URL. In Vite, only variables starting with VITE_ reach client code, read with import.meta.env.VITE_API_URL. They're baked into the bundle, so anyone can read them in the browser. Never put secrets in them.",
          },
        ],
      },
      {
        slug: "common-interview-coding-patterns",
        name: "Common Interview Coding Patterns",
        description:
          "Small functions interviewers ask you to write by hand: debounce, throttle, memoize, curry, bind, flatten and deep clone.",
        cards: [
          {
            question:
              "How would you implement debounce?",
            answer:
              "Debounce returns a wrapper that restarts a timer on every call, so the real function only runs once calls stop for the delay. function debounce(fn, delay) { let timer; return (...args) => { clearTimeout(timer); timer = setTimeout(() => fn(...args), delay); }; }. Use it for search-as-you-type.",
          },
          {
            question:
              "How would you implement throttle?",
            answer:
              "Throttle lets a function run at most once per interval and ignores calls in between. function throttle(fn, limit) { let last = 0; return (...args) => { const now = Date.now(); if (now - last >= limit) { last = now; fn(...args); } }; }. Use it for scroll handlers. Debounce waits until activity stops; throttle runs at a steady pace.",
          },
          {
            question:
              "How would you implement memoize?",
            answer:
              "Memoize wraps a function and caches results by argument, so repeat calls skip the work. function memoize(fn) { const cache = new Map(); return (arg) => { if (!cache.has(arg)) cache.set(arg, fn(arg)); return cache.get(arg); }; }. The cache lives in a closure. It's only safe for pure functions.",
          },
          {
            question:
              "How would you implement currying?",
            answer:
              "A curry function collects arguments until it has as many as the original needs, then calls it. function curry(fn) { return function curried(...args) { return args.length >= fn.length ? fn(...args) : (...more) => curried(...args, ...more); }; }. Then f(1)(2)(3) and f(1, 2)(3) both work. It relies on closures.",
          },
          {
            question:
              "How would you implement your own bind?",
            answer:
              "bind returns a new function that calls the original with a fixed this and any preset arguments. Function.prototype.myBind = function (ctx, ...preset) { const fn = this; return function (...args) { return fn.apply(ctx, [...preset, ...args]); }; }. The returned function closes over fn, ctx and preset.",
          },
          {
            question:
              "How would you flatten a nested array?",
            answer:
              "The built-in way is arr.flat(Infinity). By hand, use recursion: const flatten = (arr) => arr.reduce((acc, x) => Array.isArray(x) ? acc.concat(flatten(x)) : acc.concat(x), []). flatten([1, [2, [3]]]) gives [1, 2, 3]. Mention flat first, then show the recursive version.",
          },
          {
            question:
              "How would you make a deep clone of an object?",
            answer:
              "Use structuredClone(obj). It deep copies nested objects, arrays, Dates, Maps and Sets. JSON.parse(JSON.stringify(obj)) works for plain data but drops functions and turns Dates into strings. By hand you recurse over the keys, but that breaks on circular references.",
          },
        ],
      },
    ],
  },
  {
    slug: "mongodb",
    name: "MongoDB",
    description:
      "MongoDB and Mongoose for interviews: documents, CRUD and query operators, schemas, validation, middleware, aggregation, data modeling, populate, indexes and geospatial queries.",
    sets: [
      {
        slug: "mongodb-basics",
        name: "MongoDB Basics and Documents",
        description:
          "What MongoDB is, how documents, BSON, collections and ObjectIds work, the 16 MB limit, and the tools around it: Atlas, Compass and Mongoose.",
        cards: [
          {
            question:
              "What is MongoDB, and how does it store data?",
            answer:
              "MongoDB is a NoSQL document database. It stores data as JSON-like documents, grouped into collections. Documents can nest objects and arrays, so they map naturally to JavaScript objects.",
          },
          {
            question:
              "How do collections and documents compare to tables and rows in SQL?",
            answer:
              "A collection is roughly a table and a document is roughly a row. The difference is that a document can nest objects and arrays, so related data can live in one record instead of being joined. A collection also has no fixed columns by default.",
          },
          {
            question:
              "What is BSON, and how is it different from JSON?",
            answer:
              "BSON is Binary JSON, the format MongoDB uses to store documents and send them over the wire. It looks like JSON but is binary, and it adds types JSON doesn't have, such as Date, ObjectId and Decimal128. You write JSON-like objects and the driver converts them to BSON for you.",
          },
          {
            question:
              "Do all documents in a collection need the same structure?",
            answer:
              "No. MongoDB doesn't enforce a structure by default, so one document can have fields another lacks. That is flexible, but inconsistent data can creep in, so you add rules with Mongoose schemas or $jsonSchema validation.",
          },
          {
            question:
              "What is the _id field, and what is an ObjectId?",
            answer:
              "Every document needs a unique _id, which is its primary key and is always indexed. If you don't supply one, an ObjectId is created automatically. An ObjectId is a 12-byte value, usually shown as a 24-character hex string. You can use your own _id values, such as a string or a number, as long as they are unique within the collection.",
          },
          {
            question:
              "Who generates an ObjectId, and what is inside it?",
            answer:
              "The driver usually generates it on the client before the insert. It is 12 bytes: a timestamp, a random value and a counter. Because it starts with a timestamp, ObjectIds sort roughly by creation time, and getTimestamp() gives you the creation date.",
          },
          {
            question:
              "What is the maximum size of a MongoDB document, and why does it matter?",
            answer:
              "A single document can be at most 16 MB. It rarely matters for normal records, but it shapes your data model: an array that can grow without limit, such as every comment on a popular post, will eventually hit the cap. In that case you reference the related documents from a separate collection instead of embedding them.",
          },
          {
            question:
              "What are embedded documents, and why are they useful?",
            answer:
              "An embedded document is an object or array of objects stored inside another document, like an address inside a user. You read the parent and its related data in one query with no join. The trade-off is duplicated data if the same item is embedded in many places.",
          },
          {
            question:
              "What is MongoDB Atlas, and what do you need to set up before connecting to a cluster?",
            answer:
              "Atlas is MongoDB's managed cloud service. It hosts your database cluster and handles backups, scaling and monitoring. Before connecting, you create a database user and add your IP address to the network access list, then use the connection string Atlas gives you.",
          },
          {
            question:
              "What is MongoDB Compass, and when would you use it instead of mongosh?",
            answer:
              "Compass is MongoDB's GUI. It lets you browse databases and collections, run filters, edit documents, view indexes and see query performance without writing commands. I use it to explore data and debug quickly. mongosh, the command-line shell, is better for scripts, repeatable commands and anything you want to copy into code or run on a server.",
          },
          {
            question:
              "What is Mongoose, and why use it instead of the plain MongoDB driver?",
            answer:
              "Mongoose is an ODM (object data modeling) library for Node.js. It adds schemas, validation, defaults, middleware and populate on top of the driver. MongoDB is flexible about structure, and Mongoose gives your app a defined shape and a place for business rules.",
          },
          {
            question:
              "Does MongoDB support joins and transactions?",
            answer:
              "Yes to both. The $lookup aggregation stage does a join between collections, and multi-document transactions work on replica sets. Writes to a single document are always atomic, so modeling related data in one document often removes the need for a transaction.",
          },
        ],
      },
      {
        slug: "shell-crud-and-query-operators",
        name: "MongoDB Shell, CRUD and Query Operators",
        description:
          "Using mongosh to create, read, update and delete documents, with query operators, projection, sorting and the difference between update and replace.",
        cards: [
          {
            question:
              "How do you start the MongoDB shell, and how do you move between databases?",
            answer:
              "Run mongosh with a connection string. Inside it, use dbName switches to a database, show dbs lists databases, show collections lists the collections, and db shows the current database. A database is only created when you first write data to it, so use alone creates nothing.",
          },
          {
            question:
              "How do you insert one document or many?",
            answer:
              "Use db.collection.insertOne({ ... }) for one document and db.collection.insertMany([{ ... }, { ... }]) for several in one call. Both return the generated _id values, and the collection is created automatically on the first insert. insertMany stops at the first error by default; pass { ordered: false } to keep going.",
          },
          {
            question:
              "How do you read documents with find and findOne?",
            answer:
              "db.collection.find(filter) returns a cursor over all documents that match the filter, and find() with no argument matches everything. findOne(filter) returns just the first match as a document, or null. A filter like { role: 'admin' } matches on equal field values.",
          },
          {
            question:
              "What are the comparison operators in MongoDB queries?",
            answer:
              "$gt is greater than, $gte is greater than or equal, $lt is less than, $lte is less than or equal, $eq is equal and $ne is not equal. They go inside the field's condition: db.tours.find({ price: { $lt: 500 } }). Combine two on one field for a range, such as { price: { $gte: 100, $lte: 500 } }. $in and $nin match a field against a list of values.",
          },
          {
            question:
              "How do you write an AND query and an OR query?",
            answer:
              "AND is the default: put several fields in one filter and all must match, like find({ difficulty: 'easy', price: { $lt: 500 } }). For OR, use find({ $or: [ { price: { $lt: 100 } }, { rating: { $gt: 4.5 } } ] }). A common mistake is passing a second condition as a second argument to find, which is the projection, not a filter.",
          },
          {
            question:
              "How do you query nested fields and arrays?",
            answer:
              "Use dot notation in quotes for nested fields: find({ 'address.city': 'Paris' }). For an array field, find({ tags: 'sql' }) matches documents where the array contains that value. Use $in for any of several values, $all for all of them, and $elemMatch when several conditions must hold on the same array element.",
          },
          {
            question:
              "What is projection, and how do you use it?",
            answer:
              "Projection is the second argument to find and chooses which fields come back. { name: 1, price: 1 } returns only those fields plus _id, and { password: 0 } returns everything except that field. You can't mix including and excluding, except for _id.",
          },
          {
            question:
              "How do you sort, limit and skip results in MongoDB?",
            answer:
              "Chain them on the cursor: db.tours.find().sort({ price: 1 }).skip(20).limit(10). Sort with 1 for ascending and -1 for descending. Skip and limit give you pagination, but skip gets slower with large offsets because MongoDB still walks past the skipped documents.",
          },
          {
            question:
              "How do you update documents, and what does $set do?",
            answer:
              "updateOne(filter, update) changes the first match and updateMany changes all matches. $set sets the fields you give and leaves the rest untouched: updateOne({ _id: id }, { $set: { price: 599 } }). Other operators include $inc, $unset, $push and $pull.",
          },
          {
            question:
              "What does upsert do in an update?",
            answer:
              "Upsert means update or insert. With { upsert: true } as the third argument, MongoDB updates the matching document, or inserts a new one built from the filter and the update if nothing matches. It is useful for \"create if missing\" writes.",
          },
          {
            question:
              "What's the difference between updateOne and replaceOne?",
            answer:
              "updateOne changes only the fields you name through operators like $set and keeps everything else. replaceOne(filter, newDoc) swaps the whole document for the one you pass, keeping only the _id, so any fields not in the replacement are lost.",
          },
          {
            question:
              "How do you delete documents in MongoDB?",
            answer:
              "deleteOne(filter) removes the first match and deleteMany(filter) removes all matches. deleteMany({}) empties the collection but keeps it, while drop() removes the collection itself. Deletes can't be undone without a backup, so check the filter with find first.",
          },
        ],
      },
      {
        slug: "mongoose-schemas-and-models",
        name: "Mongoose Schemas and Models",
        description:
          "Connecting with Mongoose, what schemas and models are, schema types, defaults, strict mode and how model names map to collections.",
        cards: [
          {
            question:
              "How do you connect to MongoDB with Mongoose, and why start the server after the connection?",
            answer:
              "Call await mongoose.connect(uri), which returns a promise, so wrap it in an async function and handle errors with try/catch. Start app.listen after it resolves, or exit if it fails, so the server never accepts requests it can't serve. Connect once at startup, and all queries share that connection.",
          },
          {
            question:
              "What's the difference between a Mongoose schema and a model?",
            answer:
              "A schema describes the shape of documents: field names, types, defaults and validators. A model is compiled from a schema with mongoose.model('Tour', tourSchema), and it is what you use to query and save: Tour.find(), Tour.create().",
          },
          {
            question:
              "How does Mongoose pick the collection name for a model?",
            answer:
              "Mongoose lowercases and pluralizes the model name, so mongoose.model('User', schema) uses the users collection. To use a different name, pass it as the third argument to mongoose.model.",
          },
          {
            question:
              "Why do schema fields have types?",
            answer:
              "Types tell Mongoose how to store and cast a field. Common ones are String, Number, Boolean, Date and ObjectId. Mongoose casts the string '42' to the number 42 for a Number field, and throws a cast error for something like 'abc'.",
          },
          {
            question:
              "How do you define nested objects, arrays and subdocuments in a schema?",
            answer:
              "A nested object like address: { city: String } is stored inside the document with no _id of its own. An array of types like tags: [String] stores a list. An array of schemas like comments: [commentSchema] creates subdocuments, each with its own _id.",
          },
          {
            question:
              "How do you set default values, and why use them?",
            answer:
              "Add a default to the field: createdAt: { type: Date, default: Date.now }. Pass the function itself, not Date.now(), so it runs for each new document instead of once at startup. Defaults apply when the field is undefined at creation, so clients don't have to send every field.",
          },
          {
            question:
              "What happens to fields that aren't in the schema?",
            answer:
              "By default, Mongoose runs in strict mode and silently drops fields that aren't in the schema. That protects the collection from unexpected data, such as a client sending role: 'admin' in a request body. Set strict: 'throw' to raise an error instead.",
          },
          {
            question:
              "What does the timestamps option do?",
            answer:
              "Passing { timestamps: true } as a schema option makes Mongoose add createdAt and updatedAt date fields and maintain them for you. createdAt is set on insert and updatedAt each time the document is updated. It replaces hand-written createdAt defaults and pre-save hooks.",
          },
          {
            question:
              "What does mongoose.model('User', userSchema) return, and what happens if you call it twice with the same name?",
            answer:
              "It returns the compiled model class and registers it under that name. Calling it again with the same name and a different schema throws an OverwriteModelError. Exporting the model once from its own module and importing it avoids the problem.",
          },
          {
            question:
              "What is a schema option, and which ones come up most?",
            answer:
              "Schema options are the second argument to new Schema(definition, options). The common ones are timestamps, strict, collection to name the collection, and toJSON and toObject with virtuals: true to include virtuals in the output.",
          },
          {
            question:
              "What is the __v field in Mongoose documents?",
            answer:
              "It is the version key, which Mongoose adds to every document. It helps Mongoose detect conflicting changes to arrays. It is an internal detail, so many APIs hide it with select: false on the field or a '-__v' selection.",
          },
        ],
      },
      {
        slug: "mongoose-validation-and-field-options",
        name: "Mongoose Validation and Field Options",
        description:
          "Built-in and custom validators, when validators run, runValidators, unique, select false, setters and the validation errors you will see.",
        cards: [
          {
            question:
              "What is validation in Mongoose, and when does it run?",
            answer:
              "Validation checks a document against the rules in its schema, such as required fields and ranges, before Mongoose writes it. It runs automatically on save() and create(), but not on most update methods unless you ask. A failure rejects with a ValidationError.",
          },
          {
            question:
              "What built-in validators does Mongoose have?",
            answer:
              "required works on any type. min and max apply to numbers and dates. minlength, maxlength, match (a regex) and enum apply to strings, and enum restricts a value to a list, such as ['easy', 'medium', 'difficult']. Each can take an array with a custom error message: min: [1, 'Rating must be at least 1'].",
          },
          {
            question:
              "How do you write a custom validator?",
            answer:
              "Add a validate property with a function that returns true if the value is valid: validate: { validator: function (v) { return v.length > 0; }, message: 'Cannot be empty' }. With a regular function, this is the document being saved, so a validator can compare fields. A library such as validator.js has ready-made checks like isEmail.",
          },
          {
            question:
              "Why do validators not run on findByIdAndUpdate, and how do you fix it?",
            answer:
              "Update methods like findByIdAndUpdate and updateOne work on a query, not on a document, so validators don't run by default. Pass { runValidators: true } to turn them on. Be aware that this is not the document in these validators, so ones that compare two fields can misbehave.",
          },
          {
            question:
              "How would you validate that password and passwordConfirm match?",
            answer:
              "Put a custom validator on passwordConfirm that compares it with this.password: validate: { validator: function (el) { return el === this.password; }, message: 'Passwords do not match' }. It only works on save() and create(), so change passwords by loading the user and calling save().",
          },
          {
            question:
              "Is unique a validator in Mongoose?",
            answer:
              "No. unique: true is a shortcut that asks MongoDB to build a unique index. A duplicate is rejected by MongoDB with an E11000 duplicate key error, which is not a ValidationError. Existing duplicate data would stop the index from being created.",
          },
          {
            question:
              "What errors do you commonly get from Mongoose and MongoDB, and what do they mean?",
            answer:
              "A CastError means a value couldn't be converted to the schema type, like a malformed ObjectId in findById('abc'). A ValidationError means a schema validator failed. Error code 11000 is a duplicate key on a unique index. In an API, return 400 or 409 instead of a 500.",
          },
          {
            question:
              "What does select: false do, and how do you read the field when you need it?",
            answer:
              "select: false excludes a field from query results by default, which keeps password hashes out of find results. When you need it, add it back: User.findOne({ email }).select('+password'). A document you just created still has it in memory, so remove it before sending a response.",
          },
          {
            question:
              "What is a setter in Mongoose, and how would you round a value with one?",
            answer:
              "A setter is a function on a schema field that transforms the value when it is set, before it is stored. To round a rating to one decimal: ratingsAverage: { type: Number, set: val => Math.round(val * 10) / 10 }. Built-in setters include lowercase, uppercase and trim.",
          },
          {
            question:
              "How do you make a field required with a custom message, and enforce allowed values?",
            answer:
              "Pass an array with the message: name: { type: String, required: [true, 'A tour must have a name'] }. For allowed values, use enum with a message: difficulty: { type: String, enum: { values: ['easy', 'medium', 'difficult'], message: 'Difficulty is either easy, medium or difficult' } }.",
          },
          {
            question:
              "What does { validateBeforeSave: false } do, and when is it appropriate?",
            answer:
              "It tells save() to skip schema validation. You use it for internal writes of a partial document, like setting a password reset token on a user without the other required fields. Never use it for data that came straight from a client.",
          },
        ],
      },
      {
        slug: "mongoose-crud-and-queries",
        name: "Mongoose CRUD and Queries",
        description:
          "Creating, finding, updating and deleting with Mongoose models, how queries execute, save versus update methods, and common pitfalls like missing await and CastError.",
        cards: [
          {
            question:
              "How do you create documents with Mongoose, and what happens during create?",
            answer:
              "Model.create(data) builds a document, validates it against the schema, applies defaults, saves it and resolves with the saved document. It also accepts an array to create several. The alternative is const doc = new Model(data); await doc.save(), which lets you change the document before saving.",
          },
          {
            question:
              "What do find, findOne and findById return?",
            answer:
              "find(filter) resolves to an array of documents, which is empty if nothing matches, even for a single match. findOne(filter) and findById(id) resolve to one document, or null if none exists. Always handle the null case, usually with a 404, instead of assuming the document exists. findById(id) is shorthand for findOne({ _id: id }).",
          },
          {
            question:
              "What happens if you forget await on a Mongoose query?",
            answer:
              "You get a Query object instead of data, so properties like tour.name are undefined. Worse, the query might never run, because a Mongoose query only executes when it is awaited or you call .then() or .exec(). Errors also won't reach your try/catch.",
          },
          {
            question:
              "Is a Mongoose query a promise?",
            answer:
              "Not exactly. A Query is a thenable: it has a then method, so await works on it, but it is not a real Promise, and it doesn't run until it is awaited or you call exec(). Because it is lazy, you can build it step by step: let q = Tour.find(); q = q.sort('price').limit(10); then await q.",
          },
          {
            question:
              "How do you update a document with findByIdAndUpdate, and what does the returnDocument option do?",
            answer:
              "findByIdAndUpdate(id, update, options) finds the document, applies the update and by default returns the document as it was before the change. To get the updated one, pass { returnDocument: 'after' } (the older { new: true } also works). Add runValidators: true so the schema rules apply. It resolves with null if the id doesn't exist.",
          },
          {
            question:
              "What is the difference between updating with save() and with findByIdAndUpdate()?",
            answer:
              "With save(), you load the document, change it and save it, so validators, defaults and save middleware all run. findByIdAndUpdate is one database operation and faster, but document middleware doesn't run. Use save() when your logic relies on middleware, such as hashing a password.",
          },
          {
            question:
              "How do you delete a document in Mongoose?",
            answer:
              "findByIdAndDelete(id) removes the document and returns it, or null if it didn't exist. deleteOne and deleteMany remove by filter. For a missing document, return a 404. A soft delete, which marks the record inactive, is often safer if users may need it back.",
          },
          {
            question:
              "What does the select, sort, limit and skip chain do on a Mongoose query?",
            answer:
              "They shape the query before it runs. select('name price') or select('-secret') picks fields, sort('-price name') orders by price descending then name, limit(10) caps the count, and skip(20) skips documents. Together, skip and limit paginate: skip = (page - 1) * limit. They return the query, so you can chain them in any order before awaiting.",
          },
          {
            question:
              "How do you handle an invalid ObjectId passed to findById?",
            answer:
              "Mongoose throws a CastError, because a string like 'abc' can't be cast to an ObjectId. Catch it in your error handler and send a 400, or check first with mongoose.isValidObjectId(id). A valid id that doesn't exist is different: findById returns null, so send a 404.",
          },
          {
            question:
              "What does lean() do, and when would you use it?",
            answer:
              "lean() makes Mongoose return plain JavaScript objects instead of full Mongoose documents. It is faster and uses less memory because it skips building documents with getters, virtuals and methods. Use it for read-only endpoints that return lots of data. You lose document features: no save(), no virtuals by default and no change tracking.",
          },
          {
            question:
              "How does insertMany differ from create with an array?",
            answer:
              "insertMany sends one bulk insert, so it is much faster for large batches, but it skips pre and post save middleware, so things like password hashing won't run. Model.create([...]) saves each document through save(), so middleware runs, at the cost of more round trips.",
          },
          {
            question:
              "How do you count documents or check if one exists in Mongoose?",
            answer:
              "Model.countDocuments(filter) returns how many documents match. To check existence without loading the document, use Model.exists(filter), which resolves with an object containing the _id, or null. Avoid fetching a full list and checking its length just to count.",
          },
        ],
      },
      {
        slug: "mongoose-virtuals-and-methods",
        name: "Mongoose Virtuals, Instance Methods and Statics",
        description:
          "Computed virtual properties, adding instance methods and static methods to a schema, and the User model's password helper as a worked example.",
        cards: [
          {
            question:
              "What is a virtual property in Mongoose, and why use one?",
            answer:
              "A virtual is a property computed on the fly and never stored in MongoDB. Use it for values derived from stored fields, like fullName from firstName and lastName. Define it with schema.virtual('durationWeeks').get(function () { return this.duration / 7; }), using a regular function.",
          },
          {
            question:
              "Why doesn't a virtual show up in JSON output, and how do you fix it?",
            answer:
              "By default, virtuals are not included when a document is converted with toJSON or toObject, which happens when you send it with res.json. Enable them in the schema options: new Schema(definition, { toJSON: { virtuals: true }, toObject: { virtuals: true } }).",
          },
          {
            question:
              "Can you query or filter by a virtual property?",
            answer:
              "No. A virtual only exists in Mongoose, not in the database, so MongoDB can't filter, sort or index on it. Tour.find({ durationWeeks: 2 }) matches nothing. Filter on the underlying fields instead, or store the value as a real field.",
          },
          {
            question:
              "What is the difference between an instance method and a static method in Mongoose?",
            answer:
              "An instance method is added to schema.methods and called on a document, like user.correctPassword(...). A static is added to schema.statics and called on the model, like Review.calcAverageRatings(tourId). Use instance methods for one document and statics for logic across a collection.",
          },
          {
            question:
              "How would you implement a method that checks a password against its hash?",
            answer:
              "Add an instance method that wraps bcrypt: userSchema.methods.correctPassword = async function (candidate, userPassword) { return await bcrypt.compare(candidate, userPassword); }. The hash is passed in because the password field has select: false.",
          },
          {
            question:
              "Why must you call select('+password') when logging a user in?",
            answer:
              "The password field has select: false, so User.findOne({ email }) leaves it out of the result. To compare the submitted password you need the stored hash, so you add it back with User.findOne({ email }).select('+password'). Everywhere else, the hash stays out of results by default, which reduces the chance of leaking it in an API response.",
          },
          {
            question:
              "Can you give an example of using a static method to keep a computed value up to date?",
            answer:
              "A common one is a rating average. A static like Review.statics.calcAverageRatings = async function (tourId) { ... } runs this.aggregate to group reviews by tour and average the rating, then updates the tour. A post save hook calls it after each review is saved.",
          },
          {
            question:
              "Why can't you use an arrow function for virtuals, methods and middleware?",
            answer:
              "Arrow functions don't have their own this; they inherit it from the surrounding scope. Mongoose sets this to the document, query or model when it calls your function, so an arrow function would get the wrong this. Use a regular function for virtuals, methods, statics and middleware.",
          },
          {
            question:
              "What is the difference between a virtual and a regular field with a getter?",
            answer:
              "A virtual isn't stored at all and is computed from other fields. A regular field with a get function is stored, and the getter only transforms the value when it is read, for instance to format it. Use a virtual when the value is derived, and a getter when the stored value just needs formatting.",
          },
          {
            question:
              "How do you add a custom query helper or shortcut to a model?",
            answer:
              "The simplest way is a static, like tourSchema.statics.findCheap = function () { return this.find({ price: { $lt: 100 } }); }, called as Tour.findCheap(). Either way, common filters live in one place instead of being repeated in controllers.",
          },
        ],
      },
      {
        slug: "mongoose-middleware",
        name: "Mongoose Middleware",
        description:
          "Document, query, aggregation and model middleware, what this refers to in each, and patterns like slugs, password hashing, soft delete and filtering hidden records.",
        cards: [
          {
            question:
              "What is middleware in Mongoose, and what are the four types?",
            answer:
              "Middleware, also called hooks, are functions that run before (pre) or after (post) an operation. The four types are document, query, aggregate and model middleware. They keep rules like hashing a password or hiding deleted records in the schema.",
          },
          {
            question:
              "What is document middleware, and what does this refer to in it?",
            answer:
              "Document middleware runs around document operations, mainly save. In schema.pre('save', function () { ... }), this is the document being saved, so you can change its fields before it is written, like this.slug = slugify(this.name).",
          },
          {
            question:
              "Which operations trigger save middleware and which don't?",
            answer:
              "Pre and post save hooks run on doc.save() and Model.create(). They do not run on insertMany, updateOne, updateMany, findByIdAndUpdate or findOneAndUpdate, because those work on queries, not on a document. If a rule such as password hashing must always hold, change those fields only through save().",
          },
          {
            question:
              "How do you hash a password in a pre-save hook?",
            answer:
              "userSchema.pre('save', async function () { if (!this.isModified('password')) return; this.password = await bcrypt.hash(this.password, 12); this.passwordConfirm = undefined; }). The isModified check stops it re-hashing when the user saves something else. Clearing passwordConfirm keeps it from being stored.",
          },
          {
            question:
              "What is query middleware, and what does this refer to?",
            answer:
              "Query middleware runs before or after queries like find, findOne and deleteOne. In a pre hook, this is the Query object, not a document, so you can add conditions: tourSchema.pre('find', function () { this.find({ secret: { $ne: true } }); }). It is a good place for rules that apply to every read.",
          },
          {
            question:
              "Why do people register query middleware with the regex /^find/?",
            answer:
              "Different methods trigger different hooks: find() triggers find, while findOne() and findById() trigger findOne. The regex /^find/ matches every hook name starting with find, so one function covers them all. That way a lookup by id can't bypass a filter such as hiding deleted records.",
          },
          {
            question:
              "How would you implement a soft delete in Mongoose?",
            answer:
              "Add an active field with default: true and select: false. Instead of deleting, set it to false: User.findByIdAndUpdate(id, { active: false }). Then pre(/^find/, function () { this.find({ active: { $ne: false } }); }) hides inactive records from reads, and the data stays recoverable.",
          },
          {
            question:
              "How do you hide certain documents, such as secret or draft records, from all queries and aggregations?",
            answer:
              "For finds, use query middleware: pre(/^find/, function () { this.find({ secretTour: { $ne: true } }); }). Aggregations skip find hooks, so also add aggregate middleware: pre('aggregate', function () { this.pipeline().unshift({ $match: { secretTour: { $ne: true } } }); }).",
          },
          {
            question:
              "What is aggregation middleware, and what are the pitfalls?",
            answer:
              "Aggregation middleware runs before or after aggregate(), and this.pipeline() returns the array of stages, so you can add one at the start with unshift. The pitfall is stage order: $geoNear must be the first stage, so a hook that unshifts a $match breaks any pipeline that uses $geoNear.",
          },
          {
            question:
              "How do you measure how long a query takes with middleware?",
            answer:
              "In a pre hook, store the start time on the query: this.start = Date.now(). In a post hook, compute Date.now() - this.start and log it. This works because both hooks share the same query object as this.",
          },
          {
            question:
              "How do you access the document being updated or deleted in query middleware?",
            answer:
              "In query middleware, this is the query, not the document. Run the query in a pre hook and store the result on it: this.doc = await this.model.findOne(this.getQuery()), then read this.doc in the post hook. A typical use is recalculating a parent's average after a review is changed or deleted.",
          },
          {
            question:
              "How do you use this.constructor inside a post save hook?",
            answer:
              "In a document hook, this is the document and this.constructor is its model. So in reviewSchema.post('save', function () { this.constructor.calcAverageRatings(this.tour); }) you can call a static method on the model, even though the hook is defined before the model exists.",
          },
          {
            question:
              "Why use a post-save hook, not pre-save, to recalculate an average?",
            answer:
              "In pre save, the new document hasn't been written yet, so an aggregation over the collection won't include it and the average would be one write behind. A post save hook runs after the document is stored, so the aggregation sees it. The same logic applies to updates and deletes, where you read the document in pre middleware and recalculate in post.",
          },
          {
            question:
              "How does validateBeforeSave interact with pre-save middleware?",
            answer:
              "Validation runs as a built-in pre save step before your own hooks. Passing { validateBeforeSave: false } to save() skips validation, but not your own hooks, so password hashing still runs. That is why the isModified check matters.",
          },
        ],
      },
      {
        slug: "aggregation-pipeline",
        name: "Aggregation Pipeline",
        description:
          "How the aggregation pipeline works and the stages interviewers ask about: $match, $group, $unwind, $project, $addFields, $sort, $lookup and accumulators.",
        cards: [
          {
            question:
              "What is the aggregation pipeline, and when would you use it instead of find?",
            answer:
              "The aggregation pipeline passes documents through an ordered list of stages, and each stage transforms the output of the one before. Use it when you need to compute results, such as counts, averages or grouped totals, which find can't do. In Mongoose, call Model.aggregate([stage1, stage2]).",
          },
          {
            question:
              "What does the $match stage do, and where should it go?",
            answer:
              "$match filters documents using the same query syntax as find. Put it as early as possible: it reduces the number of documents the later stages have to process, and a $match at the start of a pipeline can use an index.",
          },
          {
            question:
              "How does the $group stage work?",
            answer:
              "$group collects documents into groups by the _id expression and computes accumulators for each group: { $group: { _id: '$difficulty', num: { $sum: 1 }, avgPrice: { $avg: '$price' } } } returns one document per difficulty. Later stages must use the new field names.",
          },
          {
            question:
              "What does _id: null mean in $group?",
            answer:
              "It puts every incoming document into a single group, so the accumulators run over the whole input. It's how you get overall totals: { $group: { _id: null, total: { $sum: '$price' }, avg: { $avg: '$price' } } } returns one document. Any other value for _id, such as a field path like '$category', gives one group per distinct value.",
          },
          {
            question:
              "How do you count documents in a group?",
            answer:
              "Use $sum: 1 as the accumulator, which adds 1 for each document in the group: { $group: { _id: '$difficulty', count: { $sum: 1 } } }. $sum with a field path, like $sum: '$price', adds the field's values instead. Other accumulators include $avg, $min, $max, $first, $last, $push and $addToSet.",
          },
          {
            question:
              "What is the difference between $push and $addToSet in $group?",
            answer:
              "Both collect values into an array per group. $push adds every value, including duplicates, in the order documents arrive. $addToSet adds only unique values and doesn't guarantee order. Use $push to list all names, such as { tours: { $push: '$name' } }, and $addToSet when you only want the distinct values, such as the set of categories in a group.",
          },
          {
            question:
              "What does the $unwind stage do, and when do you need it?",
            answer:
              "$unwind takes an array field and outputs one document per element. A document with three startDates becomes three documents. You need it to group or filter by array elements, such as counting tours per month.",
          },
          {
            question:
              "How do you group by month using a date field?",
            answer:
              "Use a date operator in the group key, like $month: '$startDates', which returns the month number 1 to 12. For example: [{ $unwind: '$startDates' }, { $group: { _id: { $month: '$startDates' }, count: { $sum: 1 }, names: { $push: '$name' } } }]. There are matching operators such as $year and $dayOfWeek.",
          },
          {
            question:
              "What do $addFields and $project do, and how are they different?",
            answer:
              "$project chooses the fields in the output: 1 includes a field, 0 excludes it, and you can create computed fields. $addFields adds or overwrites fields and keeps all the others. A common use after $group is $addFields: { month: '$_id' } followed by $project: { _id: 0 }.",
          },
          {
            question:
              "How do you sort and limit aggregation results?",
            answer:
              "Add $sort and $limit stages: { $sort: { numTours: -1 } }, { $limit: 12 }. Use 1 for ascending and -1 for descending. Sort on the field names that exist at that point in the pipeline: after a $group, that means new fields such as avgPrice, not the original price.",
          },
          {
            question:
              "What does $lookup do?",
            answer:
              "$lookup performs a left outer join with another collection in the same database. You give it from, localField, foreignField and as: { $lookup: { from: 'users', localField: 'guideId', foreignField: '_id', as: 'guide' } }. Each document gets an array of matches, which you can flatten with $unwind. It is the aggregation equivalent of populate.",
          },
          {
            question:
              "What is the difference between populate and $lookup?",
            answer:
              "populate is a Mongoose feature that runs a second query by id and stitches the documents together in your app. $lookup is a pipeline stage that joins inside the database in one query. Use populate for simple cases, and $lookup when you need to filter, group or sort on the joined data.",
          },
          {
            question:
              "How would you find the average price and rating per difficulty, only for well-rated tours?",
            answer:
              "Chain stages: Tour.aggregate([{ $match: { ratingsAverage: { $gte: 4.5 } } }, { $group: { _id: '$difficulty', avgPrice: { $avg: '$price' }, avgRating: { $avg: '$ratingsAverage' } } }, { $sort: { avgPrice: 1 } }]). Match narrows the input, group computes per difficulty, and sort uses the new field.",
          },
          {
            question:
              "Do Mongoose schema features like casting and virtuals apply inside aggregate?",
            answer:
              "No. Aggregation pipelines are sent to MongoDB as written. Mongoose doesn't cast values for you, so matching an ObjectId field with a string id fails: use new mongoose.Types.ObjectId(id). Virtuals don't apply, and the results are plain objects, not documents.",
          },
          {
            question:
              "How can you check how a pipeline or query is executed?",
            answer:
              "Use explain: db.collection.find(filter).explain('executionStats'). It shows the plan and stats such as documents examined and returned. IXSCAN means an index was used, while COLLSCAN means a full collection scan.",
          },
        ],
      },
      {
        slug: "data-modeling-in-mongodb",
        name: "Data Modeling in MongoDB",
        description:
          "Embedding versus referencing, the three kinds of one-to-many, parent and child referencing, and how to decide for a given relationship in MongoDB.",
        cards: [
          {
            question:
              "What is the difference between embedding and referencing in MongoDB?",
            answer:
              "Embedding stores related data inside the parent document, like locations inside a tour. Referencing stores it in its own collection and keeps its _id in the other document, like a guide's id in a tour. Embedding gives faster reads, and referencing avoids duplication.",
          },
          {
            question:
              "What are the pros and cons of embedding?",
            answer:
              "The pros are fewer queries and faster reads, because all the related data comes back in one read, and atomic updates within a single document. The cons are that you can't easily query the embedded data on its own, the same data may be duplicated across many documents, and documents can grow toward the 16 MB limit.",
          },
          {
            question:
              "What are the pros and cons of referencing?",
            answer:
              "The pros are no duplication, a single source of truth, smaller documents, and related data that can be queried and updated independently. The cons are that fetching related data takes extra queries (populate or $lookup), which is slower than one read, and nothing guarantees a reference still points to an existing document.",
          },
          {
            question:
              "How do you decide between embedding and referencing?",
            answer:
              "Embed when the relationship is one-to-few, the data is read together and rarely changes. Reference when there are many children, the relationship is many-to-many, or the data is queried or updated on its own or changes often.",
          },
          {
            question:
              "What are the three kinds of one-to-many in MongoDB?",
            answer:
              "One-to-few means a handful of items, like a few locations per tour: embed them. One-to-many means hundreds or thousands, like reviews on a tour: usually reference them. One-to-squillions means millions or unbounded, like log entries: reference, with the child pointing to the parent.",
          },
          {
            question:
              "What is parent referencing, and when is it the right choice?",
            answer:
              "In parent referencing, each child stores the id of its parent, like each review holding the tour it belongs to. The parent keeps no array, so it can't grow without bound. It is the best fit for one-to-many with large or unbounded counts.",
          },
          {
            question:
              "What is child referencing, and what is its main drawback?",
            answer:
              "In child referencing, the parent stores an array of the children's ids, like a tour holding a guides array. It works when the number of children is small and bounded. The drawback is that the array can grow without limit, so for large sets use parent referencing.",
          },
          {
            question:
              "What is two-way referencing, and when do you use it?",
            answer:
              "Two-way referencing stores ids on both sides: a tour holds its guides' ids and each guide holds the tour ids. It suits many-to-many relationships where you often start from either side. The cost is keeping both sides consistent on every change. If you mostly query from one side, one-way referencing is simpler.",
          },
          {
            question:
              "How do you model a many-to-many relationship in MongoDB?",
            answer:
              "Reference, usually with an array of ids on one side, or both sides if you query both ways. Embedding doesn't work well because both sides would be duplicated in each other. For relationships that carry their own data, such as an enrollment with a date and grade, create a separate collection that references both sides, like a join table in SQL.",
          },
          {
            question:
              "Why would you reference tour guides rather than embed them in each tour?",
            answer:
              "Guides are users that already exist in their own collection and appear in many tours, so embedding copies the same data into each tour. If a guide changes their name or email, you'd have to update every tour that embeds it, and copies could get stale. Referencing keeps one source of truth, and populate fetches the guide when you need it.",
          },
          {
            question:
              "Why embed locations inside a tour document?",
            answer:
              "Each tour has a small, bounded number of locations, they only make sense as part of that tour, and they are almost always read together with it. Embedding means one query returns the tour with its locations, with no join.",
          },
          {
            question:
              "Why should arrays that can grow without limit not be embedded?",
            answer:
              "An unbounded array makes the document bigger on every insert until it hits the 16 MB limit, and large documents are slow to read and rewrite. Reference those items from their own collection, with each pointing at its parent.",
          },
          {
            question:
              "When should you embed data that changes often?",
            answer:
              "Usually not. Each update rewrites the large parent document, and duplicated copies are hard to keep consistent. Reference frequently changing data instead. Embedding fits data that is read often and changes rarely, like an address on a profile.",
          },
          {
            question:
              "How do you reference another document in a Mongoose schema?",
            answer:
              "Use type: mongoose.Schema.ObjectId with a ref naming the model: guides: [{ type: mongoose.Schema.ObjectId, ref: 'User' }]. Mongoose stores only the ObjectIds, and the ref tells populate which collection to read. It isn't a database constraint, so MongoDB won't stop an id that matches nothing.",
          },
          {
            question:
              "Why is embedding documents with pre-save middleware a poor pattern for referencing related users?",
            answer:
              "A pre-save hook that looks up each id and replaces it with the full user copies the data into the tour. The copies go stale when the user changes, and the hook only runs on save, not on updates. Storing ids and using populate keeps one source of truth.",
          },
        ],
      },
      {
        slug: "populate-and-computed-fields",
        name: "Populate and Computed Fields",
        description:
          "Mongoose populate and virtual populate, controlling what gets populated, avoiding circular populates, and keeping aggregated values like ratings up to date.",
        cards: [
          {
            question:
              "What does populate do in Mongoose?",
            answer:
              "populate replaces ObjectId references with the actual documents from the referenced collection. If a tour stores guide ids, Tour.findById(id).populate('guides') returns the full guide documents. Mongoose does it with a second query, so it is not a database join. It only works on fields that have a ref in the schema.",
          },
          {
            question:
              "How do you control which fields populate returns?",
            answer:
              "Pass an options object with path and select: .populate({ path: 'guides', select: 'name role photo' }), or exclude with '-__v'. This keeps sensitive or noisy fields out of the response. You can also use match to filter the populated documents.",
          },
          {
            question:
              "How can you populate a field automatically on every find?",
            answer:
              "Add query middleware: tourSchema.pre(/^find/, function () { this.populate({ path: 'guides', select: '-__v' }); }). Every find now populates guides without the controller asking. The cost is that every read pays for the extra query, even when it isn't needed.",
          },
          {
            question:
              "What is virtual populate, and why use it?",
            answer:
              "Virtual populate lets you populate documents that reference the current one, without storing an array of their ids. The tour defines tourSchema.virtual('reviews', { ref: 'Review', foreignField: 'tour', localField: '_id' }), and then Tour.findById(id).populate('reviews') works. It avoids an array that can grow.",
          },
          {
            question:
              "What is the problem with populating in both directions, and how do you avoid it?",
            answer:
              "If a review populates its tour and a tour populates its reviews, you can end up with a loop of populates, wasted queries and very large responses. Avoid it by populating only the direction you need. Auto-populate hooks on both models are the most common cause.",
          },
          {
            question:
              "What are the performance costs of populate?",
            answer:
              "Each populate adds at least one extra query, so a list endpoint with several populated paths can be slow. Reduce the cost by selecting only the needed fields, populating only on detail routes, or using lean(). For heavy joins, $lookup in an aggregation is an alternative.",
          },
          {
            question:
              "How would you keep an average rating stored on a parent document up to date?",
            answer:
              "Store ratingsAverage and ratingsQuantity on the parent and recalculate them whenever a review is created, updated or deleted. A static method on Review runs an aggregation with $sum: 1 and $avg: '$rating' and writes the result to the Tour. Hooks on review save, update and delete call it.",
          },
          {
            question:
              "What bug appears when the last review of a tour is deleted?",
            answer:
              "The aggregation returns an empty array, so stats[0] is undefined and reading stats[0].nRating throws. Check stats.length first: if there are results, write them; otherwise reset to defaults, such as ratingsQuantity: 0. Any aggregation that may match nothing needs this guard.",
          },
          {
            question:
              "Why denormalize an average into the parent instead of computing it on each read?",
            answer:
              "Computing it on each read means an aggregation over all reviews every time a tour is listed, which is slow. Storing the average and count on the tour makes reads cheap, and you pay a small cost on each write to update them. The risk is the stored value drifting if some write skips the update hook.",
          },
          {
            question:
              "How do you prevent a user from posting two reviews for the same tour?",
            answer:
              "Create a compound unique index on both fields: reviewSchema.index({ tour: 1, user: 1 }, { unique: true }). The pair must be unique together. A second review from the same user for the same tour fails with an E11000 duplicate key error, which you can turn into a clear 400 or 409.",
          },
          {
            question:
              "What is a common way to avoid N+1 queries when listing parents with children?",
            answer:
              "Don't load children in a loop. Use populate on the list query, which fetches them in one extra query, or use $lookup in an aggregation. Looping with findById per row sends one query per parent, so 100 parents mean 101 queries.",
          },
        ],
      },
      {
        slug: "indexes-and-geospatial",
        name: "Indexes and Geospatial Queries",
        description:
          "Creating and checking indexes in MongoDB and Mongoose, compound and unique indexes, and GeoJSON, 2dsphere indexes, $geoWithin and $geoNear queries.",
        cards: [
          {
            question:
              "What indexes does MongoDB create by default?",
            answer:
              "Every collection has a unique index on _id, created automatically and impossible to drop. All other indexes you create yourself. Queries on _id are fast without any work, while a query on another field scans the whole collection unless there's an index on it. You can see them with db.collection.getIndexes() in mongosh.",
          },
          {
            question:
              "How do you create indexes in MongoDB and in Mongoose?",
            answer:
              "In mongosh, db.tours.createIndex({ price: 1 }) creates an ascending index, and -1 is descending. In Mongoose, define it on the schema: tourSchema.index({ price: 1 }), or add index: true on a field. Mongoose creates the index when the model starts up.",
          },
          {
            question:
              "How do you create a compound or unique index?",
            answer:
              "List several fields in one index: schema.index({ price: 1, ratingsAverage: -1 }) for a compound index. Add { unique: true } to enforce that the combination is unique: reviewSchema.index({ tour: 1, user: 1 }, { unique: true }). Field order matters, because the index is used from the left.",
          },
          {
            question:
              "How do you check whether a query uses an index?",
            answer:
              "Run explain: db.tours.find({ price: { $lt: 500 } }).explain('executionStats'). IXSCAN in the plan means an index was used, and COLLSCAN means a full scan. If totalDocsExamined is far bigger than nReturned, an index is missing or wrong.",
          },
          {
            question:
              "How do you remove an index?",
            answer:
              "In mongosh, use db.collection.dropIndex('name') or dropIndex({ price: 1 }), and getIndexes() lists the names. If you remove an index from a Mongoose schema, Mongoose does not drop it from the database for you, so you must drop it yourself.",
          },
          {
            question:
              "What error do you get when a unique index is violated?",
            answer:
              "MongoDB rejects the write with an E11000 duplicate key error, code 11000. Mongoose passes it through as a MongoServerError, not a ValidationError. Catch code 11000 in your error handler and return a 409 or 400 with a friendly message, such as that the email is already in use.",
          },
          {
            question:
              "How does MongoDB store geospatial data?",
            answer:
              "As GeoJSON: a type such as Point, plus a coordinates array in [longitude, latitude] order. In Mongoose: startLocation: { type: { type: String, enum: ['Point'], default: 'Point' }, coordinates: [Number] }. Longitude comes first, which is a common source of bugs.",
          },
          {
            question:
              "Why is the nested type field written as type: { type: String } in a GeoJSON schema?",
            answer:
              "In a Mongoose schema, type is a reserved key that declares a field's type. GeoJSON needs a real field called type holding the string 'Point', so you write type: { type: String, enum: ['Point'] }. Without the nesting, Mongoose would read the object as a type declaration.",
          },
          {
            question:
              "What is a 2dsphere index, and when is it required?",
            answer:
              "A 2dsphere index supports queries on a sphere, like the Earth, using GeoJSON points. Create it with tourSchema.index({ startLocation: '2dsphere' }). It is required for $near and the $geoNear aggregation stage.",
          },
          {
            question:
              "How do you find documents within a certain distance of a point?",
            answer:
              "Use $geoWithin with $centerSphere: Tour.find({ startLocation: { $geoWithin: { $centerSphere: [[lng, lat], radius] } } }). The center is [longitude, latitude] and the radius must be in radians. It doesn't sort by distance; for that, use $near or $geoNear.",
          },
          {
            question:
              "How do you convert a distance to the radius that $centerSphere needs?",
            answer:
              "Divide the distance by the Earth's radius in the same unit: distance / 3963.2 for miles, or distance / 6378.1 for kilometers. For example, 250 miles is 250 / 3963.2 radians.",
          },
          {
            question:
              "How would a route like /tours-within/:distance/center/:latlng/unit/:unit handle the input?",
            answer:
              "Read distance, latlng and unit from req.params, split latlng on the comma into lat and lng, and respond with a 400 if any are missing or invalid. Convert the distance to radians, then run the $geoWithin query with [lng, lat], in that order. The swap between the URL's lat,lng and MongoDB's lng,lat is the usual bug.",
          },
          {
            question:
              "What does the $geoNear aggregation stage do?",
            answer:
              "It returns documents ordered from nearest to farthest and adds the distance to each one. A typical stage is { $geoNear: { near: { type: 'Point', coordinates: [lng, lat] }, distanceField: 'distance', distanceMultiplier: 0.001 } }. It requires a geospatial index.",
          },
          {
            question:
              "What are the rules and gotchas of $geoNear?",
            answer:
              "It must be the first stage in the pipeline, so any aggregation middleware that unshifts a $match breaks it. It needs a 2dsphere index. Distance comes back in meters, so use distanceMultiplier: 0.001 for kilometers.",
          },
          {
            question:
              "What is the difference between $geoWithin and $near?",
            answer:
              "$geoWithin matches documents inside a shape, like a circle or polygon, and doesn't sort them. $near returns documents sorted from nearest to farthest and requires a geospatial index. Use $geoWithin for \"is it inside this area\", and $near for the closest results.",
          },
        ],
      },
    ],
  },
  {
    slug: "my-behavioral-interview-practice",
    name: "My Behavioral Interview Practice",
    description:
      "My own practiced answers to common behavioral, motivation, teamwork, goals and engineering-habit interview questions, plus questions to ask the interviewer in each round.",
    sets: [
      {
        slug: "your-story-and-motivation",
        name: "Your Story and Motivation",
        description:
          "Personal answers about your background, why you moved into web development, what drives you and what interviewers can learn about you beyond your resume.",
        cards: [
          {
            question:
              "Tell me about yourself.",
            answer:
              "I went to Lehman College to pursue a Bachelor of Science in Computer Science and while studying, was working between non-profits. Upon graduation, I was offered a promotion to become a program manager, where one of my many responsibilities was working between business stakeholders and an offshore development team, developing mock-ups and documentation, writing requirements, reviewing deliverables, and logging bugs. Seeing that process up close reminded me that I got my CS degree to build, not just talk about it. So I decided to take a leap of faith, spent the next year teaching myself JavaScript, React, and Node, and the following year polishing my portfolio with Naty's Pokédex and Debí ir a PR. Now, I'm looking for a junior full-stack role where I can combine my coding skills with an understanding of requirements and users, and further strengthen my skillset as a programmer.",
          },
          {
            question:
              "Why web development / JavaScript?",
            answer:
              "Most of my classes in Lehman College revolved around Java and our curriculum of projects never really demonstrated something that a user could genuinely interact with outside of the classroom (i.e. calculator, a MineSweeper rendition). But I had one specific class that did a quick overview on HTML, CSS, and JavaScript throughout the semester and in the four months, I felt like I had produced something more realistic than my whole academic career up to that point. These were the tools that gave me freedom to design, to create, and to actually bring something to life. Our final project was just a to-do list but I was finally excited to just program something that I could physically click inside of a browser. So I promised myself I would continue building off those principles after I graduated, and here I am.",
          },
          {
            question:
              "Why do you want to work as a full-stack developer rather than specializing in only frontend or backend?",
            answer:
              "When deciding between designing the UI or designing the data that the UI would depend on, I was happy to learn that I could actually do both. When I'm curious about something, I like to understand it through and through and see how everything fits together. It's the best way for something to stick in my brain. And I think in hindsight, it will make me very versatile as a developer period -- I could tackle a front-end position or back-end position, and strengthen my skills more in-depth on either side.",
          },
          {
            question:
              "Why did you leave your last role?",
            answer:
              "I wanted to move into development, and I realized staying in program management wasn't going to get me there. The longer I stayed in that role, the further I was drifting from my SWE career. It was a risky move because I was in a comfortable position, so I gave a month's notice and handed off my responsibilities carefully. Since then I've spent my time building my skills and projects, and I'm ready to do this professionally.",
          },
          {
            question:
              "What keeps you motivated?",
            answer:
              "Just being better at something. I like to learn and I want to be good at everything I do - whether it's programming, my art, playing pool, any of my hobbies, and building something that works is the most satisfying version of that. But most of all, I'm doing this for my family. I want a career I'm good at and enjoy, while being able to take care of them.",
          },
          {
            question:
              "What are you most passionate about?",
            answer:
              "Learning. There's so much worth knowing, like history, art, and languages, that I'll never run out. Programming lets me turn what I learn into something people can use.",
          },
          {
            question:
              "What can we learn about you that's not listed on your resume?",
            answer:
              "I spent a year teaching myself how to code, deliberately without leaning on AI, because mastering my fundamentals was important to me. But now that I have a strong foundation, I'm excited to start building with LLMs. My next project is a Chrome extension that dubs Spanish shows in Puerto Rican or Dominican Spanish instead of the default Spain or Mexican dialects. Spanish is spoken by 21 different regions, but the Spanish dub for shows is always either in Spain accent or Mexican. And more often than not, these dialects have different words/phrases than the different regions who are watching them. So I want Spanish speakers to be able to watch dub in their own Spanish.",
          },
          {
            question:
              "Tell me something interesting about yourself.",
            answer:
              "I like to do way too much. I like to make art, and I want to become a better artist (painting, ceramics, digital art), I want to learn other crafts too (woodworking, robotics) but I'm just waiting until I settle into a role before I further explore.",
          },
          {
            question:
              "What do you like to do outside of work?",
            answer:
              "I like to do way too much. I like to make art, and I want to become a better artist (painting, ceramics, digital art), I want to learn other crafts too (woodworking, robotics) but I'm just waiting until I settle into a role before I further invest in those.",
          },
        ],
      },
      {
        slug: "experience-and-projects",
        name: "Experience and Projects",
        description:
          "Personal answers about your projects, hardest challenge, refactoring story, full-stack experience, education, certifications and favorite languages.",
        cards: [
          {
            question:
              "Describe your favorite project on which you've worked.",
            answer:
              "Debí ir a PR is my proudest project. Tourists in Puerto Rico tend to go to the same few spots or stay at their resort, so I built an app where people can follow \"explorations\": curated itineraries across the whole island, not just San Juan. Local ambassadors can create their own explorations, on top of the 35 I seeded, because who better to spread love about the island than someone who's from there? It's React, Node/Express, and MongoDB, with 38 REST endpoints and JWT auth in httpOnly cookies. The hardest part was image uploads. A submission could mean up to 100 images, too much for my server. So the server signs upload requests, the client uploads directly to Cloudinary, and I only store the URLs. If I rebuilt it, I'd reference locations instead of embedding them in explorations, so each location's images could upload with that location.",
          },
          {
            question:
              "What's the most difficult coding challenge you've experienced?",
            answer:
              "Implementing client-side routing in Naty's Pokédex without a routing library. On the Profile page, the user can toggle between their Favorited and Caught Pokemon, and it was a struggle keeping the UI consistent with the URL: there were inconsistencies when the user toggled modes, refreshed the page (the URL stayed the same but rendered the default /caught), moved between sections, or used browser navigation. The important architectural change was to treat the URL as the source of truth for the active Profile view, rather than the toggle's internal JavaScript state. I used the History API to update the URL, parsed the current URL to determine which view to render, and used the popstate event to handle Back and Forward. It taught me how client-side routing actually works under the hood, and gave me a much greater appreciation for tools like React Router, because I understood firsthand the complexity they abstract away.",
          },
          {
            question:
              "Describe a time when you improved an existing piece of code. What motivated the change?",
            answer:
              "After learning React, I went back to Naty's Pokédex before starting my next project, because I wanted to finish my SPA properly first. I saw how disorganized the old codebase was and I cringed, which told me how much I'd grown. I reorganized it into models, controllers, and views, since I'd actually misunderstood MVC the first time. While refactoring I found a bug I'd missed the first time around: race conditions while searching for Pokemon. A search ran on every keystroke, so a slow early response could arrive after a newer one and overwrite it or show nothing at all. I fixed it with a debounce, to cut the number of requests, and an AbortController, to cancel stale in-flight requests. The code is easier to navigate, and search results now always match what's typed. Revisiting and refactoring old code is how I found bugs I couldn't see when I wrote it.",
          },
          {
            question:
              "What experience do you have working as a full-stack developer?",
            answer:
              "I haven't held a full-stack title yet, but I've built projects, the latest being Debí ir a PR to practice those skills: a React front-end, Express API with 38 endpoints, JWT authentication with httpOnly, sameSite, secure cookies, direct signed uploads to Cloudinary, MongoDB database, and deployments on both Netlify and Render.",
          },
          {
            question:
              "How has your experience prepared you for this position?",
            answer:
              "My Bachelor's Degree has instilled in me my programming fundamentals -- to always be ready to adapt, grow, and learn and I am moving forward. Two years working with an offshore dev team taught me how requirements, bug reports, and handoffs work from the other side, so I can also understand project requirements and communicate well in async, remote settings. Combined with the projects I've built out of my own initiative, I've solidified my fundamentals and I am ready to communicate technically and I'll be easy to train.",
          },
          {
            question:
              "In what ways has your education prepared you for this role?",
            answer:
              "My CS degree gave me my fundamentals, and I earned it while working full-time, which really taught me resilience. Two years working with an offshore dev team taught me how requirements, bug reports, and handoffs work from the other side. And a year of building projects shows I can apply it. I've also completed Udemy courses in JavaScript, Data Structures & Algorithms, React, Node.js, Express, MongoDB, but the projects are what I'm proudest of.",
          },
          {
            question:
              "Do you have any technical certifications?",
            answer:
              "Udemy certificates - JS, Data Structures, and Algorithms, React, Node.js, Express, MongoDB",
          },
          {
            question:
              "What's your favorite coding language? Why?",
            answer:
              "JavaScript is my favorite because I can use it on the frontend and backend, and the feedback loop is fast. Java was my first, and I picked up JS during one of my later classes into the degree. I honestly was surprised by how flexible JavaScript is, compared to Java syntax, when I first started, and I'm excited to learn TypeScript in the future because I started off using a typed-language, Java.",
          },
          {
            question:
              "Which programming language did you learn first?",
            answer:
              "I learned Java first in school.",
          },
        ],
      },
      {
        slug: "working-style-and-teamwork",
        name: "Working Style and Teamwork",
        description:
          "Personal answers about conflicting requirements, feedback, getting unstuck, asking for help, prioritizing, teamwork and how you learn and keep up with new technology.",
        cards: [
          {
            question:
              "Tell me about a time you got unclear or changing requirements.",
            answer:
              "At ReServe, two leaders gave me requests that would have collided. My supervisor wanted ReServists inactive after six months without logging into our job portal. The Director of Partner Engagement pushed back because many of them were working, just not job hunting, and wanted to delete bots and former members instead. My supervisor wouldn't delete anyone; he needed their history for reporting. I asked each of them what they were trying to achieve. She wanted bots and former members out of her view and working ReServists active. He wanted data on everyone, past and present. Those goals didn't conflict, so I wrote requirements for our dev team with two pieces: a soft delete that hides a record from the UI but keeps it in the database, and an Active/Inactive/Archived status where \"active\" includes working ReServists and those currently looking. Both approved, reporting stayed intact, and her view was cleaner. When two requests seem to conflict, ask about the goal behind each one.",
          },
          {
            question:
              "How do you handle feedback during a code review?",
            answer:
              "In my Program Manager role, I received feedback on deliverables constantly and I learned to treat it as being about the work, not me. In a review I'd ask questions if a comment is unclear, make the change, and note the pattern so I don't repeat it. It is nothing personal and listening with an open mind is the fastest way to improve.",
          },
          {
            question:
              "What would you do if you were stuck on a bug for several hours?",
            answer:
              "I spend about 30 minutes narrowing down the problem: reproduce it, read the error, use logs or the debugger, check the docs, rubber-ducking. I want to see if I can figure it out myself first. If I haven't created a plan by then, I'll ask a friend with context - what I'm building, what I expected, what happened, and what I've tried. That respects both their time and mine. I'll sometimes use AI to explain a concept, but I verify it against the docs and never paste code I don't understand.",
          },
          {
            question:
              "How do you decide when to ask for help versus spending more time solving a problem yourself?",
            answer:
              "I give myself at least thirty minutes trying to solve a problem, and if I don't at least have a working plan to attack it, I will ask for help and communicate what the problem is, what I've already tried, and what I'm trying to do, and what's happening instead. It's an opportunity for growth but maximizing time productivity is more important to me.",
          },
          {
            question:
              "How do you prioritize tasks when you have multiple things to work on at the same time?",
            answer:
              "I clarify impact and deadlines, ask the stakeholder or manager what matters most, work one at a time, and flag early if anything will slip. One of the best things I've taken away from my PM role is this tool, Monday.com, which I actually use in my day-to-day to help me prioritize which angles to tackle my workload from. In my PM role, I used it to track bugs, manage tasks, assign tasks to members of our team, remind our boss of deadlines for deliverables and upcoming events, keep a record of everything that has been completed. Currently I use it to track which Leetcode problems I'm struggling with, which problems need more review, what language fundamentals I need to practice, what projects I have coming up.",
          },
          {
            question:
              "How do you manage multiple projects at the same time?",
            answer:
              "I genuinely like Monday.com where I can curate a visual on all of my projects, mark their priorities, assign them deadlines so I can assess which is the best way to tackle my workload for the day.",
          },
          {
            question:
              "How do you proceed when you notice a colleague has made a coding error?",
            answer:
              "I'd first make sure I'm right. Ask question privately: I noticed X, could this cause Y? I'd focus on the code, propose a solution, and offer to fix it together.",
          },
          {
            question:
              "Do you prefer to work independently or as part of a team?",
            answer:
              "Both. I can focus independently when I have a clear task, and I enjoy regrouping with my team and both offering/receiving feedback on work that we're currently doing.",
          },
          {
            question:
              "How do you approach learning a new technology or framework you have never used before?",
            answer:
              "I start with the official docs and a quick-start, then read documentation alongside a feature that I want to build. I like to take notes, both on paper and on Google Docs. I'll check out YouTube videos, google around to see other people's code, build something while I'm learning, and if worst comes to worst, I will ask AI to break down the concepts to me.",
          },
          {
            question:
              "How do you keep up with JavaScript or learn new things quickly?",
            answer:
              "I follow Jonas Schmedtmann newsletter, Colt Steele's Discord, Brad Traversy Media on YouTube, get a lot of tech-related content on my TikTok algorithm, and build small projects to try new things.",
          },
        ],
      },
      {
        slug: "strengths-weaknesses-and-goals",
        name: "Strengths, Weaknesses and Goals",
        description:
          "Personal answers about your strengths, your weakness, how colleagues see you, your goals for the next five years and what you know about the company.",
        cards: [
          {
            question:
              "What are your greatest strengths?",
            answer:
              "Attention to detail - I try to think of everything that could possibly be affected by a decision, and ask questions if I think there is something that could be affected but is out of scope. Curiosity - I am genuinely a curious person and enjoy learning. I like to be good at everything I do, so I will learn something front and back. Bridging technical and non-technical people - I really picked up on the skill of communicating between stakeholders and developers and quickly realized sometimes the business doesn't know what it needs and it's our job to help bring that to life.",
          },
          {
            question:
              "What's your greatest weakness?",
            answer:
              "Sometimes I can take too long trying to solve a problem by myself instead of asking for help, so now I've started timing myself to avoid wasting time sitting there and trying to solve something, when I should just ask someone who could help me better understand this overall and it would be a much more productive usage of my time. I especially encountered this during Leetcode.",
          },
          {
            question:
              "What five words would your colleagues use to describe you?",
            answer:
              "Organized: kept the company's shared Teams files findable. Curious: took LinkedIn Learning courses on your own initiative. Creative: brochures, flyers, newsletters, slideshows. Dependable: you gave a month's notice and handed off carefully. Clear communicator: bridged stakeholders and developers.",
          },
          {
            question:
              "What are your career goals over the next five years?",
            answer:
              "I want to become a reliable developer: ship features, learn the codebase, and absorb feedback from senior developers. I want to honor all the critical feedback I'll ever get to be a better developer and learn how to best collaborate with a team on a codebase.",
          },
          {
            question:
              "What are your professional goals?",
            answer:
              "In the first year I want to be a reliable contributor: shipping features, learning the codebase, and taking feedback from senior developers. In two to three years I'd like to own larger features, and by five I'd like to be a strong mid-level engineer who helps newer teammates ramp up.",
          },
          {
            question:
              "What are you hoping to achieve in this role?",
            answer:
              "I want to become a reliable developer who will contribute positively to this team.",
          },
        ],
      },
      {
        slug: "engineering-habits",
        name: "Engineering Habits",
        description:
          "Short answers about how you write readable code, define done, write commits and pull requests, handle .gitignore and SEO, debug unreproducible bugs and read unfamiliar code.",
        cards: [
          {
            question:
              "How do you make sure your code is understandable to other developers?",
            answer:
              "Clear names, small focused functions, consistent style (ESLint and Prettier), comments that explain why if necessary. I write code so that I can understand it when I come back in a couple months.",
          },
          {
            question:
              "What does done mean to you when you finish a feature?",
            answer:
              "It meets the acceptance criteria, has been tested, passes CI, handles edge cases and errors, is accessible, has been reviewed and merged.",
          },
          {
            question:
              "What makes a good Git commit message?",
            answer:
              "A short, subject line and, then, if needed, a body explaining why. Each commit is one focused change.",
          },
          {
            question:
              "What is a pull request and what should a good description include?",
            answer:
              "A PR description should include: what changed and why, how to test it, a link to the ticket, screenshots for UI changes, anything reviewers should focus on, anything that is unfinished. Keep PRs small.",
          },
          {
            question:
              "What is the purpose of a .gitignore file?",
            answer:
              ".gitignore lists files Git shouldn't track: .env and secrets, node_modules/. If a secret was ever committed, rotate it.",
          },
          {
            question:
              "How do you code when search engine optimization (SEO) is a priority?",
            answer:
              "Semantic HTML and a logical heading order, unique titles and meta descriptions per page, descriptive alt text, clean URLs.",
          },
          {
            question:
              "How do you approach a bug you cannot reproduce locally?",
            answer:
              "Ask for steps, device, browser, account, and time. Check logs and error tracking for that user and time, compare their environment and data with mine, and try different conditions (browser, slow network). Add targeted logging if needed and keep the reporter updated.",
          },
          {
            question:
              "How do you approach understanding an unfamiliar codebase on your first day?",
            answer:
              "Read the README and get it running locally. Find the entry point, then trace one existing feature end to end. Use git log and search to see conventions, make a small first change, ask questions after trying to figure it out myself.",
          },
        ],
      },
      {
        slug: "questions-to-ask-the-interviewer",
        name: "Questions to Ask the Interviewer",
        description:
          "Questions to ask your interviewer in the screening, technical and final rounds, grouped by what each round is for.",
        cards: [
          {
            question:
              "What are some questions you should ask your interviewer during the SCREENING ROUND?",
            answer:
              "Focus on logistics, team structure, and the big picture: 1) What does the typical interview pipeline look like from here? 2) What is the size and structure of the engineering team? 3) What are the main goals or priorities for the department this year? 4) When do you expect to make a decision on this role?",
          },
          {
            question:
              "What are some questions you should ask your interviewer during the TECHNICAL ROUND?",
            answer:
              "Focus on day-to-day development, code quality, and mentorship: 1) What tech stack is the team primarily using right now? 2) What is the biggest technical challenge or legacy pain point the team is dealing with lately? 3) What resources does the company have for new hires to study its product and processes? 4) How does the engineering team balance resources between feature requests and engineering maintenance? Tip: If you just solved a coding problem together, ask a follow-up about how they would have approached that problem and if there was a better way to go about it.",
          },
          {
            question:
              "What are some questions you should ask your interviewer during the FINAL ROUND?",
            answer:
              "Focus on growth, expectations, and culture: 1) What skills are most important to succeed in this position? 2) How does the team handle mentorship or helping junior devs ramp up? 3) How does the company support training and growth? 4) What does a typical day/week look like for a full-stack developer at your company? 5) What is your policy on working from home/remotely?",
          },
        ],
      },
    ],
  },
  {
    slug: "my-employment-history",
    name: "My Employment History",
    description:
      "My own answers about working at Benevolent and ReServe with the offshore vendor Servantek, and about moving from program management into development. For practicing real stories out loud.",
    sets: [
      {
        slug: "the-organizations-and-my-role",
        name: "The Organizations and My Role",
        description:
          "What Benevolent and ReServe are, how big the organization was, how my role grew from social media to program management, what I owned versus the vendor, and the tools I used.",
        cards: [
          {
            question:
              "What is Benevolent?",
            answer:
              "Benevolent is a nonprofit crowdfunding platform under the Fedcap Group. I usually describe it as a nonprofit version of GoFundMe. The platform partners exclusively with other nonprofit organizations that work with underserved populations, such as individuals experiencing homelessness, domestic violence survivors, formerly incarcerated individuals, and families with children who have disabilities. These partner organizations submit needs on behalf of their clients. Each need is a financial barrier that's preventing someone from moving forward in life. For example, someone might need a security deposit to move into an apartment, work boots to start a new job, or clothing and furniture for their family. Benevolent connects these needs with individual donors, shows how donations are used, and shares success stories.",
          },
          {
            question:
              "What is ReServe?",
            answer:
              "ReServe is a nonprofit organization under the Fedcap Group that connects older adults, typically 55 and older, with employment opportunities. A lot of older adults face challenges reentering the workforce or finding employment that aligns with their experience and needs. ReServe helps bridge that gap by connecting them with employment opportunities, providing ongoing support throughout their placement, and offering free professional development courses to help them strengthen their skills. They also work with participants who want to transition from their current placement into a different opportunity.",
          },
          {
            question:
              "How big was the team or organization?",
            answer:
              "Fedcap is an umbrella of 30 nonprofits operating internationally. My boss was the head of 3 different nonprofit organizations and had a separate city contract with the NYC Department of Aging to manage. I was placed in the Fedcap headquarters in Midtown Manhattan. On Benevolent's side, I was the Program Manager and managed communication with over 100 partner organizations whose validators would use our platform. On ReServe's side, I was the Social Media Manager and worked directly with the Director of Operations and Director of Partner Engagement. I reported either to the Director of Operations or the CEO. I also handled all communication with Fedcap's IT team, since I was already handling tech-related tasks.",
          },
          {
            question:
              "Why did you move from social media to program management?",
            answer:
              "After seeing my skillset and what I had to offer for Benevolent, my boss also made me the Social Media Manager for ReServe, creating content, promoting the business, and developing assets. After I monitored the website development for Benevolent, he put me in charge of managing the ReServe portal: reporting bugs, developing feature requests, and making sure the interface was user-friendly for our older-adult audience. I also drafted mock-ups for our offshore dev team, and was part of the initiative to build a whole new website with a different web vendor. Because I was already the point of contact with the offshore dev team and managed Benevolent and ReServe updates with Servantek, he also put me in charge of overseeing the development/maintenance of another program he initiated with the city, Silver Stars.",
          },
          {
            question:
              "What were you personally responsible for vs. what the vendor or others handled?",
            answer:
              "I was responsible for a lot of different things, but my tech-related responsibilities are things that could be relevant here. I owned requirements, prioritization, review and acceptance, bug logging, and documentation. It's only tech-related in the sense that I was facilitating communication between our stakeholders and the web vendor. Servantek owned implementation, architecture, and deployment.",
          },
          {
            question:
              "What tools did you use? (Jira, Trello, Slack, Figma, Google Analytics, a CMS.)",
            answer:
              "Google Docs for the bug log and feature request log; Awesome Screen Recorder & Screenshot to take and annotate screenshots of problems; Monday.com, where I transitioned into monitoring site progress; Zoom to communicate with stakeholders; Canva to create mock ups of desired features.",
          },
        ],
      },
      {
        slug: "working-with-the-dev-team",
        name: "Working With the Dev Team",
        description:
          "How I worked with the offshore dev team at Servantek: meetings and time zones, bug reports, reviewing deliverables, what I took from the website modernization, and what it taught me about software.",
        cards: [
          {
            question:
              "What was your day-to-day working with the offshore dev team?",
            answer:
              "On the days that I communicated with the offshore dev team, I was holding meetings top of the morning to accommodate their time zone in India. Anything that was a priority and needed immediate clarification over a conversation was discussed there. Otherwise, all other communications were managed asynchronously, via bug log or email.",
          },
          {
            question:
              "How did you work across time zones with an offshore team?",
            answer:
              "We relied on clear written communication. Our offshore dev team was based in India, so when we had meetings, I would schedule them top of the morning, which was the evening on their side. I created a bug log and feature request log, which didn't exist before, to track everything that went wrong or that stakeholders wanted while the team was unavailable. It worked very smoothly: I'd put in all the requests during the day, and by the time we left work, Servantek was starting their day and getting to work on them. Our communication relied on detailed tickets, screenshots and mockups, and dated clarifying questions and responses, so nothing on my end was holding the dev team up.",
          },
          {
            question:
              "How did you write up a bug so a developer could act on it?",
            answer:
              "Title, screenshot, description, expected vs. actual behavior, severity, and a screenshot or recording. The goal was that a developer could reproduce it without asking me anything.",
          },
          {
            question:
              "How did you document and prioritize defects in a bug log for Benevolent and ReServe?",
            answer:
              "I wrote reproducible bug reports with steps, expected vs actual behavior, and severity, so I know what makes a ticket useful from the developer side.",
          },
          {
            question:
              "How did you review deliverables if you weren't reading the code?",
            answer:
              "I tested against the acceptance criteria as a user would: a normal user interaction, edge cases and doing things you're not supposed to do. I compared the result to the mockups and expectations, and gave feedback tied to specific requirements. I communicated with our Director of Partner Engagement about feature requests she wanted, and after testing, I would demonstrate and walk through the new features with her. After receiving her feedback, I would report back to Servantek to make any adjustments, if needed. That's essentially user acceptance testing.",
          },
          {
            question:
              "How did you review mockups, approve drafts, and produce docs for Benevolent and ReServe?",
            answer:
              "I reviewed work from the user's perspective and gave feedback tied to requirements, which is similar to acceptance testing and PR feedback.",
          },
          {
            question:
              "How did you bridge stakeholders and offshore dev team for Benevolent and ReServe?",
            answer:
              "I've spent two years translating business needs into tickets developers could build from, so I know what a good requirement looks like and what happens when it's vague.",
          },
          {
            question:
              "How did you coordinate workflows and milestones with the vendor PM at Benevolent and ReServe?",
            answer:
              "I've seen how timelines slip, how scope creeps, and how dependencies block work. I'll be an easier teammate to plan around.",
          },
          {
            question:
              "How did you communicate feature requests and usability issues for ReServe?",
            answer:
              "I was the voice of the end user to developers, so I think about usability, not just whether code runs.",
          },
          {
            question:
              "How did you create user guides and technical documentation for Benevolent and ReServe?",
            answer:
              "I can explain technical things clearly, which helps with READMEs, PR descriptions, and onboarding teammates.",
          },
          {
            question:
              "How did you create data-driven content for ReServe?",
            answer:
              "I used engagement data to decide what to change, which is the same feedback-loop mindset as shipping and measuring features.",
          },
          {
            question:
              "What did you learn from watching the website modernization go well (or badly)?",
            answer:
              "What went well: clear mock-ups upfront reduced future work. It was essentially the same website, just styled differently and managed in WordPress. What I'd change: smaller milestones and an opportunity to pitch feature requests in the beginning, rather than add them on top of what was built in the future. The biggest lesson was that vague requirements cost the most, which is why I write clear ones.",
          },
          {
            question:
              "What did you actually learn about software development from that role?",
            answer:
              "That most problems are communication problems: unclear requirements, changing scope, and unwritten assumptions. I learned how tickets, milestones, and review cycles work, and what a useful bug report looks like. Writing requirements for developers also made me want to build them.",
          },
        ],
      },
      {
        slug: "stories",
        name: "Stories",
        description:
          "Behavioral stories from Benevolent and ReServe: a disagreement, a mistake, learning quickly, competing priorities, working with a remote vendor, my proudest accomplishment, and my former manager.",
        cards: [
          {
            question:
              "Tell me about a disagreement with the vendor or a stakeholder.",
            answer:
              "At ReServe, two leaders gave me requests that would have collided. My supervisor wanted ReServists inactive after six months without logging into our job portal. The Director of Partner Engagement pushed back because many of them were working, just not job hunting, and wanted to delete bots and former members instead. My supervisor wouldn't delete anyone; he needed their history for reporting. I asked each of them what they were trying to achieve. She wanted bots and former members out of her view and working ReServists active. He wanted data on everyone, past and present. Those goals didn't conflict, so I wrote requirements for our dev team with two pieces: a soft delete that hides a record from the UI but keeps it in the database, and an Active/Inactive/Archived status where \"active\" includes working ReServists and those currently looking. Both approved, reporting stayed intact, and her view was cleaner. When two requests seem to conflict, ask about the goal behind each one.",
          },
          {
            question:
              "Tell me about a time you made a mistake. What happened?",
            answer:
              "One mistake I made was assuming I fully understood a project's requirements before clarifying them. When taking on a new contract with NYC Department of Aging, my boss wanted a portal for customers to view jobs for that program. I assumed he wanted us to expand our existing ReServe portal by adding a new user role and the necessary features for this program. However, I later learned that the contract required an entirely separate portal because of privacy and organizational requirements. I took responsibility and communicated the corrected requirements and deliverables to the development team, and worked with them to remove the features we had initially planned. We then shifted our approach toward developing a separate portal based on our existing platform. The biggest lesson I took away from that experience was not to confuse my understanding of a requirement with the actual requirement. Now, I make a point of asking clarifying questions, before moving forward with a project.",
          },
          {
            question:
              "Tell me about a time you had to learn something quickly.",
            answer:
              "At work: when we acquired a new contract with the Silver Stars program, I had to get up to speed quickly on their organizational mission, policies, branding, and target audience. I was going to be responsible for creating marketing assets, social media content, flyers, and documentation for the program. I started by researching the organization and talking with stakeholders to clarify their expectations. In development: I wanted to become familiar with how AI-assisted development tools were being integrated into modern workflows. I realized AI is being integrated everywhere and if I don't catch up, I will fall behind. I decided to learn Claude Code and challenge myself to build an application within a week. The experience taught me that AI can significantly accelerate development, but your ability to use it effectively depends on having the technical knowledge to guide and evaluate its output.",
          },
          {
            question:
              "How do you handle competing priorities or tight deadlines?",
            answer:
              "By user impact and frequency first: anything blocking users from core tasks, the website being inaccessible because of expired SSL certificate, problems logging in or applying, came before cosmetic issues. Then by our customers who were being affected, then by our staff who was being affected. I kept a log with severity, my supervisor trusted me to communicate priority for all bugs and requests, and sent the vendor a prioritized list. Feature requests would take after bugs.",
          },
          {
            question:
              "Tell me about working with someone difficult or remote.",
            answer:
              "I communicated frequently with Servantek, who was based in India, and while one can assume it would've been difficult to communicate with her due to the different time zones, I think we actually had the best relationship with each other compared to the other Fedcap partners that she communicated with. I like to keep meetings productive and only as a means to straighten out things that can't be clarified via written communication. But otherwise, we always did our parts asynchronously in a timely manner and communicated smoothly via our Bug Report log. When worst came to worst and I couldn't communicate effectively or get in touch with the project manager of Servantek, I would speak with the head of the development team and answer any unclarified requirements for her.",
          },
          {
            question:
              "What's the accomplishment you're proudest of from those jobs?",
            answer:
              "At Benevolent, I was really proud of enhancing our weekly newsletters and promoting the people who were currently in need of our platform. Because of the consistent promotion of our customers, all of the needs under my supervision were getting met. I could also include success stories in the newsletter, celebrating someone who finally got the laptop, the work equipment or the baby clothes they needed. At ReServe, it was developing the bug-tracking log and improving the user experience for a portal that first launched twenty years ago. When I came onto the team, the Director of Partner Engagement started getting into a habit of telling me about a bug or giving me feature request to handle every other day. And I asked her, \"What were you doing before I had come onto the team?\" It was also the closest I'd gotten to getting a first look at how software development teams work.",
          },
          {
            question:
              "What would your former manager say about you?",
            answer:
              "He would say that I'm dependable and detail-oriented, and that I follow through. I think that's why he trusted me enough to unload a lot of different responsibilities to keep everything together. And that's actually why I hesitated for a while to make the decision to leave, but I gave a month's notice and handed everything off, which is how I work.",
          },
        ],
      },
      {
        slug: "the-career-change",
        name: "The Career Change",
        description:
          "My move from program management into development: my story, the gap, why I left, how I learned to code, whether I can code at this level, and what I want from a first dev role.",
        cards: [
          {
            question:
              "Walk me through your background and why you're moving into development. (Tell me about yourself)",
            answer:
              "I went to Lehman College to pursue a Bachelor of Science in Computer Science and while studying, was working between non-profits. Upon graduation, I was offered a promotion to become a program manager, where one of my many responsibilities was working between business stakeholders and an offshore development team, developing mock-ups and documentation, writing requirements, reviewing deliverables, and logging bugs. Seeing that process up close reminded me that I got my CS degree to build, not just talk about it. So I decided to take a leap of faith, spent the next year teaching myself JavaScript, React, and Node, and the following year polishing my portfolio with Naty's Pokedex and Debí ir a PR. Now, I'm looking for a junior full-stack role where I can combine my coding skills with an understanding of requirements and users, and further strengthen my skillset as a programmer.",
          },
          {
            question:
              "Why did you have an employment gap?",
            answer:
              "I wanted to move into development, and I realized staying in program management wasn't going to get me there. The longer I stayed in that role, the further I was drifting from my SWE career. It was a risky move because I was in a comfortable position, so I gave a month's notice and handed off my responsibilities carefully. Since then I've spent my time balancing part-time jobs that gave me the flexibility to continue building my skills and projects. I took additional courses and learned JavaScript, React, Node.js, Express, and MongoDB and developed a strong portfolio.",
          },
          {
            question:
              "Why are you leaving your current or last role?",
            answer:
              "I wanted to move into development and I realized I wouldn't get there staying in program management. It was a risky move because I was comfortable there, so I gave a month's notice and handed off responsibilities carefully.",
          },
          {
            question:
              "Why did the roles last the length they did?",
            answer:
              "I decided to leave in 2025 and gave a month's notice to hand off my responsibilities, so that I could focus on pursuing my SWE career.",
          },
          {
            question:
              "What have you been doing since 2025, or what are you doing now?",
            answer:
              "I've been studying, solidifying my React fundamentals, adding Node.js, Express, and MongoDB, and backend principles to my stack.",
          },
          {
            question:
              "When did you start learning to code, and how?",
            answer:
              "I got my fundamentals in college, learning CS, Java, and a brief overview of JavaScript. I solidified my HTML, CSS, and JavaScript fundamentals, then pursued learning React, Node.js, Express, and MongoDB on Udemy. The other half of my learning journey was through building my projects, and encountering all different types of bugs and learning how to handle them: race conditions, stale state, etc.",
          },
          {
            question:
              "You haven't been a developer. How do I know you can code at this level?",
            answer:
              "I haven't held a full-stack title yet, but I've built projects, the latest being Debí ir a PR to practice those skills: a React front-end, Express API with 38 endpoints, JWT authentication with httpOnly, sameSite, secure cookies, direct signed uploads to Cloudinary, MongoDB database, and deployments on both Netlify and Render.",
          },
          {
            question:
              "What are you looking for in a first dev role?",
            answer:
              "I'm looking for an environment that will promote my growth as a developer and a team that supports juniors and will demonstrate the best practices I will need to adopt in a collaborative workflow, a real codebase where I can ship features, and feedback on how to grow across the stack. I want to learn how production software is built and maintained, not just build my own projects.",
          },
          {
            question:
              "How do you feel about starting at a junior level after managing programs?",
            answer:
              "Excited, honestly. I'm not worried about title. I finally get to apply my BS degree in the field that I originally wanted to pursue and I want to be the person who's learning fast from experienced engineers. My PM background means I already work well with stakeholders, but I know my technical depth is where I need to grow, and that's what I'm here for.",
          },
          {
            question:
              "How do you handle feedback?",
            answer:
              "I welcome feedback and know that as a developer, I have a lot of room to grow. I just made it to the starting point. I want to become a better developer and need everything thrown at me so that I can improve and be on track as fast as possible.",
          },
        ],
      },
    ],
  },
  {
    slug: "my-project-deep-dive",
    name: "My Project Deep Dive",
    description:
      "My own answers to project interview questions about Naty's Pokédex and Debí ir a PR, kept in my words for reviewing and practicing out loud.",
    sets: [
      {
        slug: "intro-and-natys-pokedex",
        name: "Introduction and Naty's Pokédex",
        description:
          "My intro, and deep-dive answers on Naty's Pokédex: the build, bugs, mistakes, the hardest part, data flow, errors, stack and file structure.",
        cards: [
          {
            question:
              "Tell me about yourself and your projects.",
            answer:
              "I studied Computer Science at Lehman College while working at non-profits. After graduating I became a program manager, working between stakeholders and an offshore dev team. That reminded me I got my degree to build, so I left and taught myself JavaScript, React, and Node over the next year. I built Naty's Pokédex in vanilla HTML, CSS, and JavaScript, and Debí ir a PR, a full-stack app with React, Express, and MongoDB. Now I want a junior full-stack role where I can combine coding with an understanding of requirements and users.",
          },
          {
            question:
              "Walk me through how you created Naty's Pokédex from scratch.",
            answer:
              "I read the PokéAPI docs, saw the data was spread across several endpoints, and designed mockups in Procreate. I built every view in plain HTML and CSS with mock data first, then added real PokéAPI data, URL state and localStorage. Later I refactored to MVC, added debounced search, and saved Google Maps for last so users can log where they caught each Pokémon.",
          },
          {
            question:
              "Tell me about a challenging bug in Naty's Pokédex. How did you solve it?",
            answer:
              "My first race condition. The search ran on every keystroke, and when I typed fast, an old slow response could arrive after a newer one and overwrite it. I found it by accident, because at my normal typing speed the searches were inconsistent, and the Network tab showed requests finishing out of order. I fixed it with a debounce and an AbortController to cancel stale requests. Async responses don't arrive in the order you send them.",
          },
          {
            question:
              "Tell me about a time you made a mistake or broke something in Naty's Pokédex. What did you learn from it?",
            answer:
              "After learning React and MVC, I refactored Naty's Pokédex and renamed files from uppercase to lowercase, but some imports kept the old names. The Netlify build kept failing for a couple of days until a software engineer friend helped. Git still tracked the original casing, so it didn't match my imports. I cloned the repo fresh, fixed the names and redeployed. Working locally doesn't mean it works in production.",
          },
          {
            question:
              "What was the hardest part about Naty's Pokédex?",
            answer:
              "Client-side routing without a library: keeping the URL, history and UI in sync. On the Profile page, the UI drifted from the URL when toggling between Favorited and Caught, on refresh and with Back and Forward. The fix was treating the URL as the source of truth, using the History API and the popstate event. It made me appreciate what React Router does.",
          },
          {
            question:
              "What would you improve about Naty's Pokédex?",
            answer:
              "Though it is responsive, it's not accessible so I could definitely make the app more accessible through ARIA labels and such. If I had allocated more time for this project, I'd also implement features to sort Pokemon by type -- in the Search module, Favorites list, and Caught list. That was a feature that was definitely nice-to-have, but not necessary for the MVP.",
          },
          {
            question:
              "Show me a piece of code that you're proud of in Naty's Pokédex. Why?",
            answer:
              "I'm proud of the Google Maps API integration, my first time integrating a popular API into a project. I customized it with a retro theme, a marker based on each Pokémon's sprite, and an InfoWindow showing the Pokémon's name, id, types, and location caught. It was my favorite part and what set my Pokédex apart from a standard tutorial.",
          },
          {
            question:
              "What's a piece of code that you'd rewrite today in Naty's Pokédex?",
            answer:
              "I would rewrite my Google Maps markers. I'm using the deprecated marker because I followed outdated docs, and I kept it since it gave me the basic functionality I needed. Today I'd use AdvancedMarkerElement instead.",
          },
          {
            question:
              "How does data flow in Naty's Pokedex?",
            answer:
              "A keystroke triggers an event listener, searchController fetches from the PokéAPI, and resultsView renders the results. Clicking a result fetches that Pokémon and panelView shows it. Favoriting saves it to localStorage and profileView lists it. Marking it caught takes you to the Map module, where clicking the map reverse-geocodes an address, and logging the entry saves it to localStorage and shows it on the map and in the Caught list.",
          },
          {
            question:
              "How did you handle errors, edge cases, or loading states in Naty's Pokedex?",
            answer:
              "A spinning Pokeball shows while data loads. A failed API request shows an error page with the status code, a message and a custom Gastly GIF I made. No search results shows \"We could not find that Pokemon! Please try again.\" A wrong URL shows a 404 with another custom GIF.",
          },
          {
            question:
              "Why did you choose your specific tech stack for Naty's Pokedex? Give a reason for each technology used.",
            answer:
              "HTML for structure, CSS for styling, and vanilla JavaScript so I could learn the DOM and fundamentals before a framework. PokéAPI for data. localStorage to persist data across reloads, since it doesn't warrant any auth. Google Maps API for the map and custom markers, and the Reverse Geocoding API for an address from a clicked point.",
          },
          {
            question:
              "How did you organize your files in Naty's Pokédex? Why?",
            answer:
              "I reorganized into models, controllers, and views so data logic, flow, and rendering are separate, which made things easier to find and change. Within each, I organized by domain: the search, map and profile modules.",
          },
        ],
      },
      {
        slug: "debi-ir-a-pr",
        name: "Debí ir a PR",
        description:
          "Deep-dive answers on Debí ir a PR: the build, bugs and mistakes, data flow, errors, stack, file structure, security, auth, data modeling and working with AI.",
        cards: [
          {
            question:
              "Walk me through how you created Debí ir a PR from scratch.",
            answer:
              "Tourists in Puerto Rico tend to visit the same few spots in San Juan, so I built Debí ir a PR to guide people through curated \"explorations\" across the island. It's a React frontend for explorers, ambassadors and admins, with an Express and MongoDB API of 38 endpoints and JWT auth. Images go straight to Cloudinary through signed uploads, so they never hit my server.",
          },
          {
            question:
              "Tell me about a time you made a mistake or broke something in Debí ir a PR. What did you learn from it?",
            answer:
              "I embedded locations inside explorations because a location can't exist without one. That made image uploads and updates heavy, and I should've referenced them instead. Rather than rewrite the schemas, I learned signed direct uploads from the client to Cloudinary. Next time I'll model data around how it's queried and updated, not just how it's owned.",
          },
          {
            question:
              "What was the hardest part about Debí ir a PR?",
            answer:
              "Realizing image uploads for my Exploration documents would overwhelm my server. Instead of having the server relay images to Cloudinary, it now just signs uploads that the client sends directly. In the future I'd use parent-referencing instead of embedding Locations in Explorations.",
          },
          {
            question:
              "What would you improve about Debí ir a PR?",
            answer:
              "I would make analytics more comprehensive for Ambassadors and Admins, like each explorer's performance, how explorers interact with each exploration, and the municipalities where the most locations have been visited. I'd produce it with an aggregation pipeline in the back-end instead of calculating statistics on the client.",
          },
          {
            question:
              "Show me a piece of code that you're proud of in Debí ir a PR? Why?",
            answer:
              "I'm proud of the Exploration overview. Instead of the schema having its own images array, I derive data from its locations array, so Ambassadors don't upload separate images. The overview shows a carousel of each Location's first image and a map of all their coordinates.",
          },
          {
            question:
              "What's a piece of code that you'd write today in Diapr?",
            answer:
              "I would clean up orphaned images on Cloudinary. Deleting or editing an exploration or location doesn't remove its images. I could use the publicId returned from Cloudinary uploads to delete them when an image, location, or exploration is deleted.",
          },
          {
            question:
              "How does data flow in diapr?",
            answer:
              "A user action in a React component calls the client services layer, which fetches an Express route. It passes through middleware, a controller, a Mongoose model and MongoDB, and the JSON response updates React state. On the Explorations page, a React Router loader does the same fetch and passes the data to the component. Opening one exploration loads it and the user's progress, which is cached in React Query.",
          },
          {
            question:
              "How did you handle errors, edge cases, or loading states in diapr?",
            answer:
              "Loading spinners show on isLoading, isPending, or isMutating state, and forms show error messages. I have a React error boundary page, a route error page, and an unauthorized page. The server returns status codes with errors and sends generic error messages, hiding the stack trace in production.",
          },
          {
            question:
              "Why did you choose your specific tech stack for diapr? Give a reason for each technology used.",
            answer:
              "React for the UI, React Hook Form for forms and validation, React Query for complex state, and React Router for routing. Node/Express for a REST API, and MongoDB for document-shaped data like explorations with nested locations. Cloudinary for hosted images so my server isn't storing files, Google Maps and Geocoding APIs for locations, and Netlify and Render for hosting.",
          },
          {
            question:
              "How did you organize your files and components in diapr? Why?",
            answer:
              "I organized the client by features, services and shared components, with a feature folder per area like admin, ambassador, auth and explorations. That made it easier to reuse shared components while defining different pages for each role. The backend is MVC: schemas in /models, handlers and middleware in /controllers, routes in /routes.",
          },
          {
            question:
              "Where are you storing your API keys? How did you protect against Cross-Site Scripting (XSS) if users can type text into the app?",
            answer:
              "Secrets like the JWT secret, database URI and Cloudinary secret are environment variables on Render, and .env is in .gitignore. Cloudinary uploads are signed on the server, and I restrict the Google Maps key by domain. For XSS, React escapes rendered text, I avoid dangerouslySetInnerHTML, and cookies are httpOnly.",
          },
          {
            question:
              "What is the authentication flow in diapr?",
            answer:
              "Registering validates the fields, hashes the password with bcrypt, saves the user, and sends a JWT cookie. Logging in compares the password and issues a JWT in an httpOnly, sameSite, secure cookie. The browser sends it on later requests, and the auth middleware verifies it and attaches the user. Logout clears the cookie and authContext.",
          },
          {
            question:
              "Where do you store passwords, and what do you store for auth?",
            answer:
              "I store hashed passwords (hashed with bcrypt and salted) in the database and the JWT token is stored in an httpOnly, secure, sameSite cookie so JavaScript can't read it. The user sends this cookie on every request to verify that they're authenticated.",
          },
          {
            question:
              "Did you embed or reference anything in diapr? Why?",
            answer:
              "I embedded locations and badge in explorations, since an exploration owns them and they wouldn't exist without it. I referenced users for createdBy, updatedBy and ExplorationProgress, because users are a separate domain. I decided parent-referencing was enough instead of virtually populating them.",
          },
          {
            question:
              "Did your schema change during development? How did you handle it?",
            answer:
              "Yes. I originally removed the visitLog and visitedAt fields from explorationProgress because I thought I didn't need that data. When I connected the front-end to back-end, I remembered it was there to show the most recent badge earned, so I added it back.",
          },
          {
            question:
              "How did you handle relationships in diapr?",
            answer:
              "1) Many users can participate in many explorations 2) An ambassador can create many explorations, but an exploration can only be created by 1 ambassador 3) 1 exploration can only have 1 badge 4) 1 exploration can have many locations, a location can only belong with 1 exploration 5) 1 user can have many badges in their badge collection",
          },
          {
            question:
              "How much of your code does AI write, and how do you make sure when it's right?",
            answer:
              "I deliberately built the fundamentals myself for a year, so I understand the code I ship. Now I use AI as a tutor to break down complex concepts, and I verify against the docs, run the code, and test the edge cases. I don't paste anything I can't explain.",
          },
        ],
      },
      {
        slug: "swe-handbook-build-and-design",
        name: "SWE Handbook: Build and Design Decisions",
        description:
          "Deep-dive answers on SWE Handbook: what it is, how I built it, the stack, the schema, scoring, file structure, the hardest part, a real bug, a mistake and what I'd improve.",
        cards: [
          {
            question:
              "Tell me about SWE Handbook. What is it, and why did you build it?",
            answer:
              "SWE Handbook is a full-stack flashcard app I built to prepare for my own junior developer interviews. Study Mode uses Leitner spaced repetition, Test Mode records every answer, and a dashboard shows which topics need more work. It's React and TypeScript, Express 5, and PostgreSQL with raw SQL on Vercel and Neon. I built it because other tools didn't connect studying with honest self-assessment.",
          },
          {
            question:
              "Walk me through how you built SWE Handbook from scratch.",
            answer:
              "I planned with a README and a phased roadmap, then built frontend-first in React against mock data and TypeScript interfaces. Then I wrote an API design document and built the Express backend with SQL migrations and cookie-based JWT auth. I replaced every mock with a real call through one apiClient file, imported my 1,300+ flashcards with a script, and deployed on Vercel with Neon.",
          },
          {
            question:
              "Why did you build SWE Handbook frontend-first, and what was the trade-off?",
            answer:
              "The pages decide what data they need, so building them first showed me the real shape of the data before I designed tables. The trade-off is that the API has to match what the front end already assumes. I handled that by writing the API design document from the TypeScript interfaces the pages already used, and by sending every call through one file.",
          },
          {
            question:
              "Why did you use raw SQL with the pg library instead of an ORM?",
            answer:
              "Writing SQL by hand was a deliberate learning goal: joins, CTEs, aggregates, views and transactions. It also suited the dashboard and admin analytics, which are aggregate queries. Every query is parameterized with $1, $2 and so on, so user input can't become SQL. The trade-off is no generated types or automatic migrations.",
          },
          {
            question:
              "Why did you choose each technology in SWE Handbook's stack?",
            answer:
              "React with TypeScript, because the types catch mismatches between the API and the UI. Vite for a fast dev server and build, and React Router 7's loaders so a missing subject becomes a 404 page instead of a half-loaded screen. Tailwind for consistent design. Express 5 is small and handles async errors. PostgreSQL fits relational data and analytics. Vitest, React Testing Library and Supertest for tests, Vercel for hosting and Neon for the database.",
          },
          {
            question:
              "Walk me through SWE Handbook's database schema.",
            answer:
              "Users have a role, student or admin. Subjects contain sets, which contain flashcards, and subjects and sets are draft or published. A finished test is a test_sessions row plus one test_responses row per question with its grade. Deleting a set only sets set_id on old tests to NULL, so students keep their history.",
          },
          {
            question:
              "Why do subjects and sets have both an id and a slug?",
            answer:
              "The id never changes, so test history and foreign keys use it. The slug is the readable part of the URL, made from the name, like /study/javascript/closures. Renaming a set changes its slug and URL but not its id, so nothing breaks, and I decided not to add redirects, so an old URL returns a 404.",
          },
          {
            question:
              "How are test scores calculated in SWE Handbook, and why did you use SQL views?",
            answer:
              "A test's score is the average of its answers: grade 4 is 100%, 3 is 80%, 2 is 60%, 1 is 40%, and a timed-out question is 0%. That rule lives in a SQL view, test_scores. Views store no data, so the dashboard, track record panel and admin analytics all read from the same rule and can't disagree.",
          },
          {
            question:
              "How did you organize SWE Handbook's files, and why?",
            answer:
              "The client is organized by feature: auth, study, test, dashboard, account and admin each have their own components, pages, services and tests, and only apiClient.ts calls fetch. The server is split into routes, controllers and models, where models hold the SQL. Organizing by feature keeps everything for one part of the app in one place.",
          },
          {
            question:
              "What was the hardest part of building SWE Handbook?",
            answer:
              "The dashboards. Each number sounds simple but has edge cases: a student can retake a test, so \"mastered\" comes from the latest test only while \"questions answered\" counts every attempt. I put the scoring rules in SQL views and wrote tests against known data, where I worked out the expected totals by hand first.",
          },
          {
            question:
              "Tell me about a challenging bug you fixed in SWE Handbook.",
            answer:
              "After deploying to Vercel, every API request failed with \"Cannot use import statement outside a module\", even though my server's package.json has \"type\": \"module\". A root package.json didn't fix it, so I ran the Vercel build locally and inspected the function. Vercel had used my old compiled dist/ output, away from package.json. Deleting dist/ in the build step fixed it. The lesson: reproduce the platform's build and read what it ships.",
          },
          {
            question:
              "Tell me about a mistake you made while building SWE Handbook. What did you learn?",
            answer:
              "I installed the Vercel CLI inside the project instead of globally, and the repo root had no .gitignore, so my next commit included 7,119 node_modules files. I caught it before pushing because git status showed them. I removed them with git rm --cached, added a root .gitignore, and amended the commit. I learned to check what's staged before committing.",
          },
          {
            question:
              "What would you improve in SWE Handbook?",
            answer:
              "First, rate limiting is in memory, and on Vercel every instance keeps its own counts, so I'd move it to a shared store like Redis. Second, the main JavaScript bundle is about 580 kB, so I'd split heavy routes like the admin pages into chunks loaded on demand. Feature-wise, I'd add private student sets and custom study sessions from their weakest cards.",
          },
          {
            question:
              "Show me a piece of SWE Handbook code you're proud of, and why.",
            answer:
              "The Leitner study logic in leitner.ts. It's plain functions with no React, and the rules are constants: a Box 1 card is drawn 3 times as often as a Box 3 card, and a Box 2 card twice as often. Randomness is passed in as a parameter, so tests can check exactly which card comes next. Keeping the rules out of the UI made them easy to test.",
          },
        ],
      },
      {
        slug: "swe-handbook-data-flow-and-security",
        name: "SWE Handbook: Data Flow, Auth and Security",
        description:
          "Deep-dive answers on how data moves through SWE Handbook: requests end to end, saving tests, login, password resets, permissions, errors, deployment and the content import.",
        cards: [
          {
            question:
              "Walk me through what happens when a student opens a study session in SWE Handbook.",
            answer:
              "The route's React Router loader runs before the page renders and calls a services function, which uses apiClient to fetch /api, sending the login cookie. The controller returns a 404 unless the set is published, and the model's SQL returns its cards, with a student's grades from their latest test. The loader hands the JSON to the page, and the Leitner code puts each card in a box, low grades in Box 1.",
          },
          {
            question:
              "How does saving a test work in SWE Handbook, from the browser to the database?",
            answer:
              "The test runs in the browser, and nothing is sent until it ends. Then the client makes one POST with the times and every answer. The protect middleware takes the user id from the cookie, never from the request body. The server validates and saves the test and its answers in one transaction, and the score is worked out by SQL views, not stored.",
          },
          {
            question:
              "How did you stop a test from being saved twice in SWE Handbook?",
            answer:
              "If a save worked but the response never reached the browser, a retry could save the same test twice. So test_sessions has a UNIQUE constraint on user_id plus started_at, since a student can't start two tests at the same moment. The insert uses ON CONFLICT DO NOTHING and returns the already-saved test. I put the rule in the database because it holds even if two requests arrive together.",
          },
          {
            question:
              "Explain the authentication flow in SWE Handbook.",
            answer:
              "Sign-up creates a student, never an admin, and hashes the password with bcrypt. On login, the server checks the password and sets a cookie with a signed JWT that holds only the user's id. The cookie is httpOnly, sameSite lax, and secure in production. On every protected request, the protect middleware verifies the JWT and looks the user up, and restrictTo checks the role.",
          },
          {
            question:
              "Why did you store the login token in a cookie instead of localStorage?",
            answer:
              "Any JavaScript on the page can read localStorage, so an XSS bug could steal the token. An httpOnly cookie can't be read by JavaScript; the browser just sends it. sameSite lax covers most cross-site request forgery. The catch is the front end and API must share a site, so I deployed both on one Vercel domain.",
          },
          {
            question:
              "How do password resets work in SWE Handbook?",
            answer:
              "The server emails a link with a random token, and the database stores only a SHA-256 hash of it, so a leaked database can't be used to reset anyone's password. The link expires after 30 minutes and is deleted once used. The reset and login routes also have stricter rate limits.",
          },
          {
            question:
              "How do you enforce permissions in SWE Handbook?",
            answer:
              "On the server, for every route. Protected routes run protect, and admin routes add restrictTo(\"admin\"), so a student gets a 403 even calling the API directly. Drafts are filtered in the SQL, and the client never sends a user id because the server takes it from the verified cookie. Front-end route guards only control what's shown.",
          },
          {
            question:
              "How did you protect SWE Handbook against SQL injection and XSS?",
            answer:
              "For SQL injection, every query uses placeholders like $1, so input is always treated as data. Sorting can't use a placeholder, so requests choose from a fixed list of ORDER BY clauses. For XSS, React escapes rendered text and I never use dangerouslySetInnerHTML, and the login token is in an httpOnly cookie.",
          },
          {
            question:
              "How does SWE Handbook handle errors on the server and the client?",
            answer:
              "On the server, expected problems throw an AppError with a status code and message, and one error handler turns them into responses; anything unexpected becomes a generic 500. On the client, apiClient turns a failed response into an ApiError so forms show the message under the right input. A throwing loader shows the route's error page, and an unreachable server shows a \"server unreachable\" page with Try again.",
          },
          {
            question:
              "How does SWE Handbook handle loading states?",
            answer:
              "Most data loads through React Router loaders before a page renders, so pages don't need their own loading flags. Admin lists dim the table and show a spinner while keeping old results visible. Forms disable the submit button while the request is in flight, and a failed test save offers a retry.",
          },
          {
            question:
              "How do search, sorting and pagination work in SWE Handbook?",
            answer:
              "Search and sort are stored in the URL, like ?q=react&sort=cards, so Back returns to the same list and links can be shared. Admin lists are handled on the server, with SQL returning one page of 10 plus the total count. Student lists are small, so they load once and filter and sort in the browser.",
          },
          {
            question:
              "What happens to a student's history when an admin deletes a set in SWE Handbook?",
            answer:
              "Their history stays. The set's id on old tests and study sessions is set to NULL with ON DELETE SET NULL, and each test row keeps a copy of the subject and set names, so history can still say which set it was. I kept it because a student's past results are their data, not the admin's.",
          },
          {
            question:
              "How is SWE Handbook deployed?",
            answer:
              "Both apps are in one Vercel project, defined as two services in vercel.json. Requests to /api go to the Express server as a serverless function, and every other path goes to the React build. Because both share one domain, the login cookie works without cross-site settings. The database is PostgreSQL on Neon, with secrets as Vercel environment variables.",
          },
          {
            question:
              "How did you get over 1,300 flashcards into SWE Handbook's database?",
            answer:
              "The cards live as markdown files, one folder per subject and one numbered file per set. A Node script parses them and checks every field against the same length limits as the database. It lists every problem at once and imports nothing if any are found. Everything goes in one transaction, and without a --write flag it's a dry run that rolls back.",
          },
        ],
      },
      {
        slug: "swe-handbook-working-with-ai",
        name: "SWE Handbook: Working with AI",
        description:
          "Deep-dive answers on how I built SWE Handbook with Claude Code: what I delegated, how I reviewed and verified its work, the context and guardrails I set up, and where it went wrong.",
        cards: [
          {
            question:
              "How did you use AI while building SWE Handbook?",
            answer:
              "I used Claude Code, an AI coding agent in my terminal and editor, as a pair programmer. I made the product and design decisions, and Claude wrote most of the code in small pieces that I reviewed and approved one at a time. The AI did most of the typing, while I owned the decisions, the review and what got committed.",
          },
          {
            question:
              "How do you make sure code an AI wrote for SWE Handbook is actually correct?",
            answer:
              "I don't treat it as done because it looks right. I review in small slices and ask why when I don't understand something. After every change the type checker, linter and most affected tests run. Tests use expected values I worked out myself, like dashboard totals by hand, and I check every feature in the browser.",
          },
          {
            question:
              "How did you give the AI context about SWE Handbook so it didn't start from scratch each session?",
            answer:
              "I kept the project's knowledge in files the AI reads at the start of a session. A CLAUDE.md holds the working rules, a project overview holds the stack and domain rules, and a recap file covers what was built, the decisions and what's next. Every session starts from the same understanding, and it doubles as documentation for me.",
          },
          {
            question:
              "Tell me about a time the AI was wrong while you built SWE Handbook. How did you catch it?",
            answer:
              "During deployment, the API crashed on Vercel. Claude's first guess was missing environment variables, but the runtime log showed a module-loading error. Its next suggestion sounded reasonable but the next deploy showed the same error, so we ran the production build locally and found Vercel was deploying my old compiled files with package.json in the wrong folder. I treat an AI's explanation as a hypothesis until a log or reproduction confirms it.",
          },
          {
            question:
              "How did you use AI agents for testing in SWE Handbook?",
            answer:
              "I set up two agents. A test-writer agent on a cheaper model wrote large batches of tests from a tight brief. A test-runner agent on a stronger model independently reviewed risky phases like login and saving tests. A hook let both write only test files, and the runner only reported code bugs to me instead of fixing them.",
          },
          {
            question:
              "How did you use AI to create the flashcard content for SWE Handbook?",
            answer:
              "My own Quizlet sets were messy: duplicates, outdated answers and inconsistent wording. I wrote an agent that handles one subject at a time: it removes duplicates, fact-checks answers, rewrites cards in interview style and groups them into sets of at most 30. Anything it wasn't sure about, it logged for me to decide, and I reviewed the results.",
          },
          {
            question:
              "What guardrails did you put on the AI while building SWE Handbook?",
            answer:
              "Some were automatic: a hook runs Prettier and ESLint on every file the AI edits, and another only lets the test agents write test files. Some were rules, like never run the seed script against production. And some were process: I commit and push myself, every decision goes past me, and secrets stay with me.",
          },
          {
            question:
              "What did you deliberately not hand over to AI on SWE Handbook?",
            answer:
              "The decisions. The product rules were mine, like no redirects after a rename, the 30-card cap and the scoring scale, and so were the architecture choices: frontend-first, raw SQL, and cookies instead of localStorage. I also kept the final review, committing, and anything involving credentials. My personal interview answers are in my own words.",
          },
          {
            question:
              "How did you keep AI costs and wasted effort down on SWE Handbook?",
            answer:
              "Running test agents after every change used a lot of tokens and slowed me down, so I changed the rule. Tests are now written only when I ask, in batches, and after each change the AI only runs the type checker, linter and most affected tests. I also used a cheaper model for repetitive test batches and a stronger one only for reviews.",
          },
          {
            question:
              "If an interviewer asks whether AI wrote SWE Handbook, how do you answer honestly?",
            answer:
              "I'd say yes, AI wrote a lot of the code, and I'd be specific. I designed the app, made the product and architecture decisions, and reviewed every change before accepting it. I can explain any part, like why the scores are SQL views. The hard part isn't generating code, it's knowing what to build and judging whether the output is right.",
          },
          {
            question:
              "How do you decide whether to trust an AI suggestion?",
            answer:
              "It depends on how costly a mistake would be and how easy it is to check. A small refactor covered by the type checker and tests, I check quickly. For auth, permissions or saving scores, I read it closely and want tests with expected values I worked out myself. I have to be able to defend every line in an interview.",
          },
          {
            question:
              "What did you learn about working with AI from building SWE Handbook?",
            answer:
              "The quality of the output depends on the quality of the context and the review. With clear rules, a current recap and a tight brief, its work was consistent, but when it was guessing, like in the deployment bug, it was confidently wrong. I also learned to break work into small pieces, because big changes are harder to check.",
          },
        ],
      },
    ],
  },
  {
    slug: "nodejs",
    name: "Node.js",
    description:
      "Node.js for interviews: architecture, the event loop and thread pool, streams and events, the http module, CommonJS and ES modules, npm, configuration, debugging and process-level errors.",
    sets: [
      {
        slug: "nodejs-fundamentals",
        name: "Node.js Fundamentals and Architecture",
        description:
          "What Node.js is, what V8 and libuv do, why one thread can serve many users, when Node fits, and how to deal with blocking, CPU-heavy work and multiple cores.",
        cards: [
          {
            question:
              "What is Node.js, and what is it not?",
            answer:
              "Node.js is a JavaScript runtime: it runs JavaScript outside the browser using Google's V8 engine, plus APIs for the file system, networking, processes and more. It is not a language and not a web framework. Express is a framework built on top of it. Unlike the browser, Node has no window or DOM, but it has process, Buffer, fs and http.",
          },
          {
            question:
              "Why is Node.js used for backend development?",
            answer:
              "You write the server in the same language as the front end, so teams can share code and skills. Its non-blocking I/O handles many connections with little memory. The npm ecosystem is also very large.",
          },
          {
            question:
              "When is Node.js a good fit, and when is it a poor one?",
            answer:
              "It fits I/O-heavy work: APIs talking to a database, real-time apps like chat, and streaming. It's a poor fit for sustained CPU-heavy work like video encoding, because that blocks the single JavaScript thread. For that, use worker threads or another service.",
          },
          {
            question:
              "What do V8 and libuv each do in Node.js?",
            answer:
              "V8 is Google's JavaScript engine. It compiles your JavaScript to machine code and manages memory. libuv is a C library that gives Node its event loop, asynchronous I/O and the thread pool. So V8 runs your code, and libuv handles waiting on the outside world.",
          },
          {
            question:
              "Besides V8 and libuv, what else does Node.js bundle?",
            answer:
              "Node bundles a few C and C++ libraries for specific jobs: llhttp parses HTTP, c-ares does DNS lookups, OpenSSL handles cryptography and TLS, and zlib does compression. Node's core modules like fs, http and crypto wrap these libraries and libuv, so you rarely touch them directly.",
          },
          {
            question:
              "Is Node.js really single-threaded?",
            answer:
              "Your JavaScript runs on one main thread, so only one piece runs at a time. But Node has other threads behind the scenes, like libuv's thread pool for file system and crypto work. So it's single-threaded for your code, not for the whole process.",
          },
          {
            question:
              "What happens when you run node app.js?",
            answer:
              "Node starts the process, sets up V8 and libuv, then runs your entry file from top to bottom, loading modules as it goes and registering callbacks for timers, I/O and events. Then it starts the event loop. It keeps looping while there is pending work and exits when nothing is left.",
          },
          {
            question:
              "How can a single thread serve thousands of users at once?",
            answer:
              "Most server work is waiting for a database, disk or network. Node starts that work, lets the operating system do the waiting, and moves on to the next request. When it finishes, the event loop runs the callback. One long-running callback would hold everyone up.",
          },
          {
            question:
              "What's the difference between blocking and non-blocking code in Node?",
            answer:
              "Blocking code makes the thread wait until the operation finishes, like fs.readFileSync. Non-blocking code starts the operation and returns right away, and a callback or promise delivers the result later. In a server, one blocking call stalls every other request.",
          },
          {
            question:
              "Is it ever fine to use a synchronous function like readFileSync?",
            answer:
              "Yes, in startup code. Reading a config file with readFileSync before the server starts blocks nothing that matters. Inside a request handler it blocks every other user, so use fs/promises there.",
          },
          {
            question:
              "How do you read a file without blocking, and what does the callback look like?",
            answer:
              "Use the asynchronous API. With callbacks: fs.readFile('data.txt', 'utf-8', (err, data) => { if (err) return handle(err); use(data); }). Callbacks are error-first. Today you'd usually write const data = await fs.promises.readFile('data.txt', 'utf-8') inside try/catch.",
          },
          {
            question:
              "How do you use built-in modules like fs, path or http?",
            answer:
              "Import them by name. In CommonJS: const fs = require('fs'). In ES modules: import fs from 'fs'. The node: prefix, like node:fs, makes it clear it's a core module. Core modules need no installation. Common ones are fs for files, path for building paths, http for servers, events, crypto and os.",
          },
          {
            question:
              "How would you handle CPU-intensive work in a Node server?",
            answer:
              "Move it off the main thread so the event loop stays responsive. Use worker_threads to run JavaScript in separate threads in the same process. Or use a separate service, or a job queue like BullMQ with worker processes. Don't leave heavy work inside a request handler.",
          },
          {
            question:
              "How do you use multiple CPU cores with Node.js?",
            answer:
              "One Node process uses one core for JavaScript, so to use more you run several processes. The built-in cluster module does this, as do PM2 or containers behind a load balancer. worker_threads is different: it splits CPU-heavy work inside one process.",
          },
        ],
      },
      {
        slug: "event-loop-and-thread-pool",
        name: "Event Loop, Thread Pool and Non-Blocking I/O",
        description:
          "How the Node.js event loop works: its phases, nextTick and microtasks, setImmediate, the libuv thread pool, and how to avoid blocking the loop.",
        cards: [
          {
            question:
              "What is the event loop in Node.js?",
            answer:
              "The event loop is how Node runs callbacks without blocking. After your top-level code finishes, it keeps checking for work that is ready, like expired timers, finished I/O and incoming connections, and runs those callbacks one at a time. A slow callback delays everything behind it.",
          },
          {
            question:
              "What are the phases of the Node.js event loop?",
            answer:
              "Each turn of the loop goes through these phases in order: timers (setTimeout and setInterval callbacks), pending callbacks, idle and prepare (internal), poll (new I/O events and their callbacks), check (setImmediate callbacks), and close callbacks. The three to remember are timers, poll and check.",
          },
          {
            question:
              "What does the poll phase do?",
            answer:
              "Poll retrieves new I/O events and runs their callbacks, such as a finished file read or incoming data on a socket. If nothing is ready, it can wait there for I/O, but only until the next timer is due. Timers and setImmediate callbacks run in their own phases.",
          },
          {
            question:
              "Does setTimeout(fn, 100) run fn after exactly 100 ms?",
            answer:
              "No, 100 ms is the minimum delay. The callback runs in the timers phase once that time has passed, so if the loop is busy running other callbacks, it runs late. That's why timers are unreliable for precise timing.",
          },
          {
            question:
              "What's the difference between setImmediate and setTimeout(fn, 0)?",
            answer:
              "setImmediate runs its callback in the check phase, right after poll. setTimeout(fn, 0) runs in the timers phase of a later loop turn. From the main module their order isn't guaranteed. Inside an I/O callback, setImmediate always runs first.",
          },
          {
            question:
              "What is process.nextTick, and how does it differ from setImmediate?",
            answer:
              "process.nextTick queues a callback to run as soon as the current operation finishes, before the event loop continues and even before promise callbacks. The names are misleading: setImmediate runs on the next loop turn, while nextTick runs sooner. Use nextTick rarely; setImmediate or a promise is usually the better choice.",
          },
          {
            question:
              "In what order do synchronous code, nextTick, promises, timers and setImmediate run?",
            answer:
              "Synchronous code finishes first. Then the nextTick queue runs, then promise callbacks, and only after that timers and setImmediate. So console.log('start'), a setTimeout, a setImmediate, a promise .then, a nextTick and console.log('end') print: start, end, tick, promise, then timeout and immediate in either order.",
          },
          {
            question:
              "When do the nextTick queue and the microtask queue run?",
            answer:
              "After each callback finishes, Node runs the whole nextTick queue first, then the promise microtask queue. This also happens when the main script finishes. So a promise callback queued inside a timer callback runs before the next timer callback, not after the whole timers phase.",
          },
          {
            question:
              "Can process.nextTick starve the event loop?",
            answer:
              "Yes. The nextTick queue is emptied completely before the loop moves on, so a callback that keeps scheduling more nextTick callbacks means timers and I/O never get a turn. To repeat work without blocking I/O, use setImmediate instead.",
          },
          {
            question:
              "What is the libuv thread pool, and what runs on it?",
            answer:
              "It's a set of worker threads in libuv that run operations the OS can't do asynchronously, like file system calls, dns.lookup, and some crypto and compression. When a task finishes, its callback is queued back on the event loop. Your JavaScript still runs on one thread.",
          },
          {
            question:
              "What is the default size of the thread pool, and how do you change it?",
            answer:
              "The default is 4 threads. Set the UV_THREADPOOL_SIZE environment variable before the process starts, for example UV_THREADPOOL_SIZE=8 node app.js. Changing it only helps if you have many concurrent pool tasks and enough CPU cores. With more than 4 simultaneous tasks, the extra ones wait in a queue.",
          },
          {
            question:
              "Which operations use the thread pool and which don't?",
            answer:
              "Network I/O like HTTP does not use the pool, because the OS tells Node when sockets are ready. The pool is for file system calls, dns.lookup, and some crypto and zlib functions. So many simultaneous pbkdf2 calls can queue up, while many HTTP requests don't.",
          },
          {
            question:
              "What's the difference between the event loop and the thread pool?",
            answer:
              "The event loop is the single thread that runs your JavaScript callbacks. The thread pool is a group of extra threads that run slow native operations in the background. When the pool finishes, the callback still runs on the main thread.",
          },
          {
            question:
              "How do you avoid blocking the event loop?",
            answer:
              "Keep every callback short. Avoid synchronous APIs like readFileSync or pbkdf2Sync inside handlers. Don't run long loops or heavy computation on request data, and be careful with JSON.parse on very large objects. Break large work into chunks, or move it to worker threads or another process.",
          },
          {
            question:
              "When does a Node.js process exit?",
            answer:
              "When the event loop has nothing left to wait for: no pending timers, I/O, open servers or sockets. A listening server keeps the process alive. process.exit() ends the process immediately, without waiting for pending work.",
          },
          {
            question:
              "How is Node's event loop different from the browser's?",
            answer:
              "The idea is the same: one thread, a callback queue, and microtasks. In Node, libuv implements the loop with phases like timers, poll and check, and adds setImmediate and process.nextTick. The browser's loop also handles rendering and user events.",
          },
        ],
      },
      {
        slug: "events-streams-and-http",
        name: "Events, Streams and the http Module",
        description:
          "EventEmitter and the observer pattern, readable and writable streams with backpressure and pipeline, and building a basic server with Node's built-in http module.",
        cards: [
          {
            question:
              "What is an EventEmitter, and what pattern does it implement?",
            answer:
              "EventEmitter, from the events module, lets an object emit named events and lets other code register listeners for them. It's the observer pattern: the emitter doesn't know who listens. Much of Node is built on it, including streams and the http server.",
          },
          {
            question:
              "How do you create and use an EventEmitter?",
            answer:
              "Create an instance, register listeners with on, and trigger them with emit. const emitter = new EventEmitter(); emitter.on('order', (id) => console.log('Order', id)); emitter.emit('order', 42). Use once for a listener that should run a single time.",
          },
          {
            question:
              "How do you build your own class that emits events?",
            answer:
              "Extend EventEmitter and call this.emit inside your methods. class OrderService extends EventEmitter { create(order) { this.emit('created', order); } } Callers subscribe with service.on('created', handler). The service stays independent of what happens afterwards, like sending an email.",
          },
          {
            question:
              "What should you know about how EventEmitter behaves?",
            answer:
              "Listeners run synchronously, in the order they were registered, when emit is called. If an error event is emitted and nothing listens for it, Node throws and can crash the process, so attach an error handler to streams and sockets.",
          },
          {
            question:
              "How do you create a basic HTTP server with Node's http module?",
            answer:
              "Call http.createServer with a request handler, then listen on a port. const server = http.createServer((req, res) => { res.writeHead(200, { 'Content-Type': 'text/plain' }); res.end('Hello'); }); server.listen(3000). The handler gets req for the incoming request and res for sending the response.",
          },
          {
            question:
              "Why does the server emit a request event, and how do you listen to it?",
            answer:
              "The http server is an EventEmitter, and the function you pass to createServer is just a listener for its request event. So http.createServer(handler) is the same as creating the server and calling server.on('request', handler).",
          },
          {
            question:
              "How would you do routing with the raw http module?",
            answer:
              "Read req.method and the path from req.url, and branch on them. Parse the URL with new URL(req.url, 'http://localhost') to get url.pathname and url.searchParams. For example, if method is GET and the path is /api/items, send JSON, else respond 404. This gets messy fast, which is why Express exists.",
          },
          {
            question:
              "Why must you set the headers before sending the response body?",
            answer:
              "An HTTP response is sent as status line, then headers, then body. Once Node starts writing the body, the headers have already gone out. Calling writeHead or setHeader after that throws ERR_HTTP_HEADERS_SENT, which also happens when a handler responds twice.",
          },
          {
            question:
              "How do you send a JSON response from a raw Node server?",
            answer:
              "Set the content type and send a string. res.writeHead(200, { 'Content-Type': 'application/json' }); res.end(JSON.stringify(data)). Without the header, clients may treat the body as plain text. For a 404, use the same pattern with status 404 and a JSON error body. res.end accepts only strings or Buffers, so an object must be serialized first.",
          },
          {
            question:
              "How do you read a request body in a raw Node server?",
            answer:
              "The request is a readable stream, so the body arrives in chunks. Collect them and join at the end: const chunks = []; req.on('data', (c) => chunks.push(c)); req.on('end', () => { const body = JSON.parse(Buffer.concat(chunks).toString()); }). Wrap JSON.parse in try/catch. Frameworks do this for you.",
          },
          {
            question:
              "What are streams in Node.js, and what problem do they solve?",
            answer:
              "Streams process data piece by piece instead of loading it all into memory first. Reading a 2 GB file with readFile needs 2 GB of memory, while a stream uses little memory and can start sending immediately. They suit large files and network traffic.",
          },
          {
            question:
              "What are the four types of streams?",
            answer:
              "Readable streams produce data, like fs.createReadStream. Writable streams accept data, like fs.createWriteStream or an HTTP response. Duplex streams are both, like a TCP socket. Transform streams change data as it passes through, like zlib.createGzip.",
          },
          {
            question:
              "How do you consume a readable stream?",
            answer:
              "Listen to events: data for each chunk, end when no more data is coming, and error for failures. A cleaner modern way is async iteration: for await (const chunk of stream) { process(chunk); }, with try/catch for errors. Chunks are Buffers unless you set an encoding.",
          },
          {
            question:
              "What is backpressure in streams?",
            answer:
              "Backpressure is when a readable stream produces data faster than the writable side can handle, like reading a fast disk and writing to a slow client. Without control, the unsent data piles up in memory. Streams signal it: write returns false, and the source pauses until the writable emits drain.",
          },
          {
            question:
              "What does pipe do, and why is it better than handling data events manually?",
            answer:
              "readable.pipe(writable) connects two streams and handles backpressure for you, pausing the source when the destination is full. Writing every data chunk yourself ignores backpressure and can use unbounded memory. To serve a big file: fs.createReadStream('video.mp4').pipe(res).",
          },
          {
            question:
              "What's the difference between pipe and stream.pipeline?",
            answer:
              "pipe handles backpressure but not errors: if one stream fails, the others stay open and can leak resources. pipeline forwards errors, cleans up all the streams, and tells you when it's done. Prefer it: await pipeline(fs.createReadStream('a.txt'), zlib.createGzip(), fs.createWriteStream('a.txt.gz')).",
          },
          {
            question:
              "How would you send a large file to a client with Node?",
            answer:
              "Stream it instead of reading it into memory. Create a read stream, handle its error event, and pipe it to the response: const stream = fs.createReadStream(path); stream.on('error', () => { res.statusCode = 500; res.end('Error'); }); stream.pipe(res). Memory stays flat whatever the file size.",
          },
          {
            question:
              "How does Node handle incoming HTTP header names?",
            answer:
              "Node's http module lowercases the incoming header names, so you read them as req.headers['content-type'] or req.headers.authorization, whatever case the client sent. That fits the HTTP rule that header names are case-insensitive. Express exposes the same req.headers object and adds req.get() or req.header(), which look up a header with any case.",
          },
        ],
      },
      {
        slug: "modules-and-npm",
        name: "Node Modules and npm Packages",
        description:
          "How require, module.exports and the module cache work, how ES modules differ in Node, and how npm, package.json, semver and lock files manage dependencies.",
        cards: [
          {
            question:
              "What is a module in Node.js, and which module systems does Node support?",
            answer:
              "In Node, every file is its own module with its own scope, so top-level variables don't leak into other files. Node has two module systems. CommonJS is the original one, with require and module.exports, and is the default for .js files. ES modules use import and export and are enabled by \"type\": \"module\" in package.json or the .mjs extension.",
          },
          {
            question:
              "What happens when you call require('./file')?",
            answer:
              "Node resolves the path to an absolute filename, loads the file, wraps its code in a function, runs it, and returns the value of module.exports. It also stores the result in a cache keyed by the filename. Loading is synchronous, which is fine at startup but one reason require shouldn't be called repeatedly inside request handlers.",
          },
          {
            question:
              "What is the module wrapper function, and what variables does it give you?",
            answer:
              "Node wraps each CommonJS file in a function before running it, which is why top-level variables are local to the file. The wrapper's parameters are exports, require, module, __filename and __dirname. They look global but are really local arguments to the wrapper. That's also why a top-level return works in a CommonJS file.",
          },
          {
            question:
              "What's the difference between exports and module.exports?",
            answer:
              "exports starts out pointing to the same object as module.exports, but require always returns module.exports. Use exports.add = fn to add named values, or module.exports = X to export one thing. If you assign exports = something, the export stays an empty object.",
          },
          {
            question:
              "When would you use module.exports instead of exports?",
            answer:
              "Use module.exports when the module exports a single value, like a class, function or router: module.exports = class Calculator {}. Use exports.name = value for a group of named helpers, which callers pick with destructuring: const { add } = require('./math').",
          },
          {
            question:
              "How does Node's module cache work, and what does it mean in practice?",
            answer:
              "After the first require of a file, Node caches its module.exports. Later requires return the cached object without running the file again. So top-level code runs once and every importer shares one instance, which makes a module a simple singleton, handy for a database connection.",
          },
          {
            question:
              "How does Node find the module you require?",
            answer:
              "Core modules like fs are matched first. A path starting with ./ or ../ is resolved relative to the current file, trying the exact name, then .js and .json extensions, then a folder's index.js. A bare name like express is searched in node_modules folders in the current directory and then each parent directory.",
          },
          {
            question:
              "What happens with circular dependencies in CommonJS?",
            answer:
              "If a requires b and b requires a, b gets a's partially filled exports: only what a had exported before it called require. Node doesn't throw, so you get undefined values that fail later. Avoid it by moving shared code into a third module.",
          },
          {
            question:
              "How do you use ES modules in Node.js?",
            answer:
              "Use import and export syntax in files Node treats as ES modules: set \"type\": \"module\" in package.json, or name the files .mjs. Relative imports need the full file extension, like import { add } from './math.js'. Core modules work as import fs from 'node:fs'. Top-level await is allowed.",
          },
          {
            question:
              "What practical differences do you hit when switching from CommonJS to ES modules in Node?",
            answer:
              "There is no require, module.exports, __filename or __dirname in ES modules; use import.meta.url instead. Imports are static, relative paths need file extensions, and the code is always in strict mode. Top-level await works.",
          },
          {
            question:
              "Can CommonJS and ES modules import each other?",
            answer:
              "An ES module can import a CommonJS module, getting module.exports as the default export. A CommonJS file can't use import syntax, but it can use dynamic import('./x.mjs'), which returns a promise. Mixing the two causes errors like ERR_REQUIRE_ESM, so pick one system per project when you can.",
          },
          {
            question:
              "How do you read a JSON file in Node, and why not always use require?",
            answer:
              "In CommonJS, require('./data.json') parses the file and returns the object. It's synchronous and cached, so changes to the file aren't picked up. For data that changes at runtime, read it with fs.promises.readFile and JSON.parse the text.",
          },
          {
            question:
              "What are npm and package.json for?",
            answer:
              "npm is Node's package manager: a command-line tool and a public registry of packages. package.json is the project's manifest, holding its name, scripts and dependencies with version ranges. Anyone can clone the project and run npm install to rebuild it.",
          },
          {
            question:
              "What's the difference between dependencies and devDependencies?",
            answer:
              "dependencies are packages the app needs at runtime in production, like express. devDependencies are only needed while developing or building, like eslint, a test runner or TypeScript, and you add them with npm install -D. Production installs can skip them with npm install --omit=dev, which keeps deployments smaller.",
          },
          {
            question:
              "How do you install, update and remove packages?",
            answer:
              "npm install express adds a runtime dependency, and npm install -D eslint adds a dev dependency. npm install with no name installs everything in package.json. npm uninstall express removes a package, and npm update upgrades within the allowed version ranges.",
          },
          {
            question:
              "What's the difference between a local and a global install?",
            answer:
              "A local install goes in the project's node_modules and is recorded in package.json, so each project has its own version. A global install (npm install -g) is available everywhere on your machine. Prefer local for project dependencies so teammates and CI get the same version.",
          },
          {
            question:
              "What is semantic versioning?",
            answer:
              "Semantic versioning uses three numbers, major.minor.patch, such as 4.18.2. A patch fixes bugs, a minor adds features without breaking anything, and a major may include breaking changes. It's a convention, so still read the changelog for major upgrades.",
          },
          {
            question:
              "What do ^ and ~ mean in a dependency version?",
            answer:
              "They set which updates npm may install. ^1.3.4 allows minor and patch updates, anything from 1.3.4 up to but not including 2.0.0. ~1.3.4 allows only patch updates, up to but not including 1.4.0. An exact version like 1.3.4 allows no updates.",
          },
          {
            question:
              "What is package-lock.json, and should you commit it?",
            answer:
              "package-lock.json records the exact version of every installed package, including dependencies of dependencies. package.json only has ranges, so without it two installs can get different versions. Commit it so every developer, CI run and server gets identical dependencies.",
          },
          {
            question:
              "What's the difference between npm install and npm ci?",
            answer:
              "npm install can update the lock file and reuses an existing node_modules. npm ci deletes node_modules and installs exactly what the lock file says, failing if it doesn't match package.json. Use npm ci in CI and production builds, and npm install when changing dependencies.",
          },
          {
            question:
              "What are npm scripts, and how do you run them?",
            answer:
              "The scripts field in package.json maps names to shell commands, like \"dev\": \"node --watch server.js\". Run them with npm run dev; start and test also work as npm start and npm test. Locally installed tools like eslint work in scripts without npx.",
          },
          {
            question:
              "How does pnpm differ from npm, and why might a team pick it?",
            answer:
              "Both install from the npm registry and read package.json, but pnpm keeps one copy of each package version in a global store and links it into projects. That saves disk space and speeds up installs. npm ships with Node and is the default, while pnpm is popular in monorepos.",
          },
          {
            question:
              "How do you keep a Node project's dependencies safe?",
            answer:
              "Run npm audit to check for known vulnerabilities, and fix with npm audit fix or by upgrading. Commit the lock file and use npm ci in CI. Add dependencies carefully, since every package runs with full access to your process.",
          },
        ],
      },
      {
        slug: "config-debugging-and-process-errors",
        name: "Environment Variables, Debugging and Process Errors",
        description:
          "Configuring Node apps with environment variables and .env files, auto-restart and debugging tools, unhandled rejections and uncaught exceptions, graceful shutdown, and the crypto module.",
        cards: [
          {
            question:
              "What are environment variables, and how do you use them in Node?",
            answer:
              "Environment variables are key-value settings supplied by the operating system, used to keep configuration and secrets like database URLs and API keys out of the code. In Node they're on process.env, like process.env.PORT. Values are always strings, so convert them yourself, for example Number(process.env.PORT).",
          },
          {
            question:
              "What information and controls does the process object give you?",
            answer:
              "process is a global object that represents the running program. Useful reads: process.argv (command-line arguments), process.env (environment variables) and process.cwd() (current folder). Use process.exit(code) to end with a status, though it stops immediately and drops pending work.",
          },
          {
            question:
              "What is NODE_ENV, and what does it change?",
            answer:
              "NODE_ENV is a convention for naming the environment, usually development, production or test. Node itself doesn't change, but libraries do: Express caches views and gives less verbose errors in production. Set it like NODE_ENV=production node app.js.",
          },
          {
            question:
              "How do you load variables from a .env file?",
            answer:
              "Use the dotenv package: require('dotenv').config() at the top of the entry file. It reads the file and copies the values into process.env, available from every module. Newer Node versions can do it natively with node --env-file=.env app.js. Add .env to .gitignore and commit an .env.example without secrets.",
          },
          {
            question:
              "What's the difference between a .env file and a config file, and how do you keep secrets safe?",
            answer:
              "A .env file holds secrets and per-machine values, so it's never committed. A config file like config.js is committed and holds non-secret settings, usually reading from process.env. Keep .env in .gitignore and commit an .env.example with fake values.",
          },
          {
            question:
              "How do you validate configuration at startup?",
            answer:
              "Read every required variable once in a single config module and fail fast if one is missing or invalid, instead of failing later in a request. For example, check that DATABASE_URL exists and PORT is a number. Then the rest of the code imports the config object, not process.env.",
          },
          {
            question:
              "How do you restart a Node server automatically when files change?",
            answer:
              "In development, use nodemon (nodemon server.js), which restarts the process whenever watched files change. Newer Node versions have it built in: node --watch server.js, so no extra dependency is needed. Put it in a script, like \"dev\": \"node --watch server.js\". Neither tool is for production; use a process manager or a container platform there.",
          },
          {
            question:
              "How do you debug a Node.js application?",
            answer:
              "Start it with the inspector: node --inspect server.js, or --inspect-brk to pause on the first line. Then attach Chrome DevTools through chrome://inspect, or use the VS Code debugger. You can set breakpoints, step through code, inspect variables and evaluate expressions. console.log is fine for quick checks, but breakpoints show the real state.",
          },
          {
            question:
              "What is an unhandled promise rejection, and what does Node do about it?",
            answer:
              "It's a rejected promise with no catch handler and no await inside try/catch. Since Node 15, it's thrown as an uncaught exception, which crashes the process. The real fix is handling errors at the source by always awaiting or catching promises.",
          },
          {
            question:
              "How do you handle unhandledRejection and uncaughtException globally, and should you keep running?",
            answer:
              "Register process.on handlers as a last resort for logging. Don't keep running as if nothing happened, because after an uncaught error the app's state is unknown. Log it, close the server gracefully, then exit with process.exit(1) and let a process manager like PM2 restart it.",
          },
          {
            question:
              "What is the difference between unhandledRejection and uncaughtException?",
            answer:
              "unhandledRejection fires when a promise is rejected and nothing handles it, like a forgotten await or catch. uncaughtException fires when a synchronous error is thrown and nothing catches it. Both are for logging and cleanup, not for recovery.",
          },
          {
            question:
              "How do you shut down a Node server gracefully?",
            answer:
              "Listen for SIGTERM and SIGINT, which orchestrators and Ctrl+C send. In the handler, call server.close() to stop accepting new connections and let in-flight requests finish, close database connections, then exit. This avoids dropped requests during deploys.",
          },
          {
            question:
              "What does the crypto module provide, and how do you generate a secure random token?",
            answer:
              "crypto is Node's built-in module for random bytes, hashes, password hashing (scrypt, pbkdf2), encryption and more. For a random token, such as a password reset token: crypto.randomBytes(32).toString('hex'). Store only a hash of it, like createHash('sha256').update(token).digest('hex'), so a leaked database doesn't leak working tokens.",
          },
          {
            question:
              "Why use crypto.randomBytes instead of Math.random for tokens?",
            answer:
              "Math.random is a fast, predictable generator that isn't designed for security. crypto.randomBytes and crypto.randomUUID use a cryptographically secure source, so tokens and session IDs can't be guessed. Use Math.random only for non-security things like shuffling a list.",
          },
        ],
      },
      {
        slug: "backend-practices-caching-and-deployment",
        name: "Backend Practices: Threads, Caching and Deployment",
        description:
          "Everyday backend topics a junior is asked about: processes vs threads, caching basics, designing a signup and login flow, and building a feature from database to UI.",
        cards: [
          {
            question:
              "What's the difference between a process and a thread, and where does Node fit?",
            answer:
              "A process is a running program with its own memory. A thread runs inside a process and shares its memory with other threads. Node runs your JavaScript on one main thread, and for CPU-heavy work you can start worker threads or child processes.",
          },
          {
            question:
              "What is caching, and why would a backend use it?",
            answer:
              "Caching stores the result of slow or repeated work, like a database query, so later requests can reuse it. It makes responses faster and takes load off the database. The trade-off is stale data, because the cached copy can fall behind. Common stores are Redis, memory and CDNs.",
          },
          {
            question:
              "What's the difference between cache-aside and write-through caching?",
            answer:
              "In cache-aside, the app checks the cache first. On a miss it reads the database and saves the result in the cache. In write-through, every write goes to both the cache and the database, so the cache stays fresh but writes are slower. Cache-aside is the most common.",
          },
          {
            question:
              "How do you stop cached data from going stale?",
            answer:
              "Give each entry a time to live (TTL) so it expires on its own, and invalidate it when the underlying data changes, for example by deleting the key after an update. A short TTL gives fresher data but more database hits. Example: cache a product list for 60 seconds and delete that key whenever an admin edits a product.",
          },
          {
            question:
              "How would you design a basic signup and login flow?",
            answer:
              "Signup: validate the input, hash the password with bcrypt, save the user, and never return the hash. Login: find the user by email, compare the password with the hash, and issue a session cookie or a JWT. Give the same vague error for a wrong email or password, and use HTTPS.",
          },
          {
            question:
              "How would you build a feature end to end, from a database table to a React component?",
            answer:
              "Work from the bottom up. Create the table and migration, then an API route with validation, and test it with curl or Postman. On the frontend, call the endpoint with fetch, handle loading and error states, and render the result in a component. Then try the whole path in the browser.",
          },
        ],
      },
      {
        slug: "async-patterns-in-node-services",
        name: "Async Patterns in Node Services",
        description:
          "Backend scenarios with promises in Node services: promisifying callbacks, missing awaits and returns, parallel versus dependent calls, partial failures, external APIs and unhandled rejections.",
        cards: [
          {
            question:
              "How do you use async and await with callback-based APIs like fs.readFile?",
            answer:
              "For the file system, import the promise version: import { readFile } from 'node:fs/promises'; const text = await readFile('data.txt', 'utf8'). For other legacy error-first callback functions, wrap them with util.promisify: const query = promisify(legacyDb.query).bind(legacyDb). The promise rejects with the callback's error, so try/catch works.",
          },
          {
            question:
              "The condition if (isAllowed(user)) always passes because isAllowed is async. What's wrong?",
            answer:
              "An async function always returns a Promise, and a Promise object is truthy whatever it later resolves to, so the check always passes. In permission code that lets everyone through. Fix it with if (await isAllowed(user)). ESLint's no-misused-promises rule catches this.",
          },
          {
            question:
              "A saveUser function calls database.save(user) inside braces but returns undefined. How do you fix it?",
            answer:
              "With braces, a function only returns what you explicitly return, so the Promise from database.save is dropped. Callers who await saveUser() don't actually wait, and a failure becomes an unhandled rejection. Fix it with return database.save(user), or make the function async and await it.",
          },
          {
            question:
              "When can you use Promise.all in a service, and when can't you?",
            answer:
              "Use it for independent calls: const [user, orders] = await Promise.all([getUser(id), getOrders(id)]) takes as long as the slower call, not both added up. Don't use it for dependent steps. If chargePayment needs the id from createOrder, await createOrder first.",
          },
          {
            question:
              "Promise.all rejects while a route loads several required records. How should the route handle it?",
            answer:
              "If every record is required, failing fast is correct. Catch the error, send no partial data, and pass it to next(err) so the right status goes out: 404 for a missing record, 502 for a failed upstream service, 500 for our own bug.",
          },
          {
            question:
              "A dashboard can still render when one of five optional data sources fails. How do you collect the results?",
            answer:
              "Use Promise.allSettled. It waits for every promise and returns { status: 'fulfilled', value } or { status: 'rejected', reason } for each, so one failure doesn't hide the others. Show the successful sections, log the rejected ones, and keep Promise.all for data the response can't do without.",
          },
          {
            question:
              "An external API returns 200 and valid JSON, but a required user id is missing. What should your service do?",
            answer:
              "Don't trust it. A 200 only means the request worked, not that the data has the shape you expect. Validate the response against a schema, for example with Zod, and if a required field is missing, log it and return a 502 to your client. Otherwise bad data fails later or gets saved.",
          },
          {
            question:
              "How do you keep an external API failure from leaking internal details through your endpoint?",
            answer:
              "Catch the error, log the full details on the server, and send the client a generic message with a suitable status, like 502 for a bad upstream response. Never forward the upstream body, URLs, API keys or stack traces. In Express, let one central error handler decide what the client sees.",
          },
          {
            question:
              "A Node command exits with an unhandled rejection. How do you find the cause without hiding it globally?",
            answer:
              "Read the stack trace and rejection reason to find the promise with no handler. The usual causes are a missing await or .catch(). Fix it where the error starts, and don't add a global handler to silence it, because that hides real bugs.",
          },
        ],
      },
    ],
  },
  {
    slug: "react",
    name: "React",
    description:
      "React for interviews: JSX, props and state, rendering and reconciliation, hooks and effects, useReducer and Context, routing, styling (CSS Modules, styled-components, Tailwind) and common patterns.",
    sets: [
      {
        slug: "react-fundamentals",
        name: "React Fundamentals",
        description:
          "What React is, the declarative component model, SPAs versus server rendering, how a project starts, and the tooling around it today.",
        cards: [
          {
            question:
              "What is React, and is it a library or a framework?",
            answer:
              "React is a JavaScript library for building user interfaces out of reusable components. It handles rendering and state, but not routing or data fetching, so you add other libraries. That's why it's called a library, not a framework. Frameworks like Next.js are built on top of it.",
          },
          {
            question:
              "What problem does React solve compared with vanilla JavaScript?",
            answer:
              "It keeps the UI in sync with your data. In vanilla JavaScript you find DOM nodes and update them by hand whenever data changes, which gets error-prone. In React you update state and React updates the DOM for you. The same state always produces the same UI.",
          },
          {
            question:
              "What does it mean that React is declarative?",
            answer:
              "You describe what the UI should look like for the current state, not the steps to change the DOM. Imperative code says: find this node, set its text. React code says: render a list with these items, and React works out the DOM changes. That makes code easier to read.",
          },
          {
            question:
              "What is a React component, and what can it return?",
            answer:
              "A component is a reusable function that takes props and returns a description of some UI, usually JSX. It can hold its own state with hooks. It can return an element, a string, an array or null to render nothing, and its name must start with a capital letter.",
          },
          {
            question:
              "What's the difference between a component, a component instance and a React element?",
            answer:
              "A component is the function, the blueprint. An instance is one use of it in the tree, with its own state: two Button elements are two instances. A React element is a plain object that describes what to render, such as the result of <Button />, and it is created again on every render.",
          },
          {
            question:
              "What's the difference between a single-page application and server-side rendering?",
            answer:
              "With server-side rendering, the server builds the HTML for each page and the browser loads a new page on each navigation. With a single-page app, the server sends one HTML shell and a JavaScript bundle, and the client swaps views without full reloads. SPAs have a slower first load and weaker SEO by default.",
          },
          {
            question:
              "How do you start a new React project today, and what happened to Create React App?",
            answer:
              "Create React App is deprecated. For a client-side app, use a build tool like Vite: run npm create vite@latest and pick the React template. For apps that need routing and server rendering, the React team recommends a framework such as Next.js.",
          },
          {
            question:
              "What's different about a Vite React project compared with Create React App?",
            answer:
              "Vite serves source files as native ES modules, so startup and hot reload are fast, while CRA bundled everything with webpack first. The entry file is src/main.jsx, components use .jsx, you start with npm run dev instead of npm start, and index.html sits at the project root.",
          },
          {
            question:
              "How does a React app start up in the browser?",
            answer:
              "index.html has an empty root div and a script tag for the entry file. The entry file calls createRoot with that div, then root.render with the App component, usually wrapped in StrictMode. React then renders the whole component tree inside the root.",
          },
          {
            question:
              "What does React.StrictMode do?",
            answer:
              "It's a development-only tool that helps you find impure code. It renders components twice and runs effects an extra mount, unmount, mount cycle to expose bugs like side effects in render or missing cleanup. It does nothing in production and renders nothing visible.",
          },
          {
            question:
              "What's the difference between the react and react-dom packages?",
            answer:
              "react contains the core: components, hooks and elements. react-dom is the renderer for the browser: it creates the root and applies changes to the DOM. Other renderers, like React Native, plug into the same core, so React isn't tied to the web.",
          },
          {
            question:
              "What is Next.js, and what does it add over plain React?",
            answer:
              "Next.js is a React framework. It adds file-based routing, server-side rendering, server components and image optimization. That solves what plain client-rendered React leaves to you, like SEO and first-load speed. For a client-only app such as a dashboard, plain React with Vite is enough.",
          },
          {
            question:
              "Can you write React without JSX or a build step?",
            answer:
              "Yes. JSX is just syntax sugar, so you can call React.createElement(type, props, ...children) yourself and load React from a script tag. Nobody does this in real projects, but it shows that JSX is only function calls.",
          },
          {
            question:
              "What does ESLint add to a React project, and how is it set up today?",
            answer:
              "ESLint catches mistakes while you type. The key React rules come from eslint-plugin-react-hooks: rules-of-hooks flags hooks called conditionally, and exhaustive-deps flags missing effect dependencies. The Vite React template ships with ESLint already configured.",
          },
        ],
      },
      {
        slug: "jsx-and-conditional-rendering",
        name: "JSX, Conditional Rendering and Lists",
        description:
          "What JSX is and compiles to, how it differs from HTML, conditional rendering, fragments, rendering lists and why keys matter.",
        cards: [
          {
            question:
              "What is JSX?",
            answer:
              "JSX is a syntax extension for JavaScript that lets you write markup inside your components. It isn't HTML: each tag compiles to a function call that creates a React element. You can embed any JavaScript expression in curly braces.",
          },
          {
            question:
              "How does JSX end up running in the browser?",
            answer:
              "Browsers only understand JavaScript, so a compiler such as Babel, or esbuild or SWC in Vite, turns JSX into plain function calls at build time. Each tag becomes a call that returns a React element object, so <Button color=\"red\" /> becomes a function call.",
          },
          {
            question:
              "Why does React put markup, logic and styling in the same component file?",
            answer:
              "Older practice split files by technology: HTML, CSS and JS. In UI apps the markup, its logic and its styles change together, so React groups them by component instead. Each component is a self-contained unit you can move or reuse.",
          },
          {
            question:
              "What are the main differences between JSX and HTML?",
            answer:
              "Attributes are camelCase and a few are renamed: className instead of class, htmlFor instead of for. Every tag must be closed, like <input />. The style attribute takes an object, not a string. A component must return a single parent, which can be a fragment.",
          },
          {
            question:
              "Why must React component names start with a capital letter?",
            answer:
              "JSX uses the case of the tag to decide what it is. A lowercase tag like <div> is a built-in HTML element. An uppercase tag like <Card /> refers to a component. If you name a component card, React treats it as an unknown HTML tag.",
          },
          {
            question:
              "What can you put inside curly braces in JSX, and why can't you use if statements?",
            answer:
              "Curly braces accept any JavaScript expression, meaning anything that produces a value: variables, function calls, ternaries, map. They don't accept statements like if or for, because JSX compiles to function arguments. Use a ternary or &&, or put the logic above the return.",
          },
          {
            question:
              "What are the ways to do conditional rendering in React?",
            answer:
              "Use && for something or nothing: {isOpen && <Menu />}. Use a ternary to pick between two things: {isLoading ? <Spinner /> : <List />}. Use an early return for a whole component: if (!user) return null. null, undefined and false render nothing.",
          },
          {
            question:
              "What's the gotcha with using && for conditional rendering?",
            answer:
              "If the left side is a number, && returns that number, and React renders 0. So {items.length && <List />} shows a stray 0 on an empty list. Make the condition a boolean instead: {items.length > 0 && <List />}.",
          },
          {
            question:
              "How do you conditionally set a class name or text in JSX?",
            answer:
              "Use an expression inside the braces. A ternary works for simple cases: className={isActive ? 'tab active' : 'tab'}. For several conditions, use a template literal or a helper like clsx. If the logic gets long, move it into a variable above the return.",
          },
          {
            question:
              "What are fragments and when do you use them?",
            answer:
              "A component returns a single value, so multiple siblings need one parent. A fragment groups them without adding an extra DOM node: <>...</>. That matters for valid HTML, like table rows, or flex layouts. Use <Fragment key={id}> when you need a key.",
          },
          {
            question:
              "How do you render a list in React, and why use map instead of forEach?",
            answer:
              "Call map on the array and return a JSX element for each item: {items.map(item => <Item key={item.id} item={item} />)}. map returns a new array of elements, which React can render. forEach returns undefined, so nothing would be rendered.",
          },
          {
            question:
              "Why does React need a key prop on list items?",
            answer:
              "A key tells React which item is which between renders. With stable keys, React can reorder, add or remove only the changed items and keep each item's state with the right item. Keys must be unique among siblings. Without keys React warns and matches by position, which can cause bugs.",
          },
          {
            question:
              "Why is using the array index as a key a problem?",
            answer:
              "The index identifies a position, not an item. If the list is reordered or filtered, indexes shift, so state or input values end up on the wrong row. An index is fine for a static list. Prefer a stable id from the data, never Math.random().",
          },
          {
            question:
              "Can a child component read the key it was given?",
            answer:
              "No. key isn't passed to the component as a prop, so props.key is undefined. React uses it only to identify the element. If the child needs the value, pass it again under another name: <Item key={item.id} id={item.id} />.",
          },
          {
            question:
              "How does React protect against XSS, and what is dangerouslySetInnerHTML?",
            answer:
              "React escapes any value in curly braces, so a string containing a script tag is shown as text and not executed. dangerouslySetInnerHTML sets raw HTML and bypasses that, so it's an XSS risk with user content. Only use it with trusted or sanitized HTML.",
          },
          {
            question:
              "What values render nothing in JSX, and how do you render nothing on purpose?",
            answer:
              "null, undefined, true and false render nothing, which is why conditional expressions work. Numbers do render, including 0, and plain objects throw an error. A component that returns null renders nothing but still runs, so its hooks still run.",
          },
        ],
      },
      {
        slug: "props-and-composition",
        name: "Props, Composition and Component Design",
        description:
          "Passing data with props, one-way data flow, children and composition, avoiding prop drilling, and how to split a UI into components.",
        cards: [
          {
            question:
              "What are props, and how do you pass them?",
            answer:
              "Props are the inputs to a component, passed as attributes in JSX and received as one object: <Card title=\"Hi\" count={3} />. Strings go in quotes, anything else in curly braces. Most people destructure them: function Card({ title, count }).",
          },
          {
            question:
              "Why are props read-only?",
            answer:
              "A component must never change its own props, because they belong to the parent. Mutating them changes data the parent also uses, without React knowing. If a child needs a change, it calls a callback from the parent, or copies the value into its own state.",
          },
          {
            question:
              "What's the difference between props and state?",
            answer:
              "Props are passed in from the parent and are read-only. State is data a component owns and changes with its setter, which triggers a re-render. Props configure a component, while state lets it remember things. A parent's state is often passed to a child as props.",
          },
          {
            question:
              "How does data flow in React, and how does a child talk back to its parent?",
            answer:
              "Data flows one way, down the tree, from parent to child through props. A child can't change the parent's state directly, so the parent passes a function as a prop, such as onAdd, and the child calls it. The parent then updates its state and re-renders.",
          },
          {
            question:
              "What is the children prop?",
            answer:
              "children is a special prop that holds whatever JSX you put between a component's tags: <Card><p>Hi</p></Card>. The component renders it with {children}. It lets you build generic wrappers like cards, modals and layouts that don't need to know their content.",
          },
          {
            question:
              "What is component composition?",
            answer:
              "Composition means building complex UI by combining smaller components, often by passing JSX in as children instead of hard-coding what's inside. A Layout that takes children is an example. React favors composition over inheritance: you reuse UI by combining components.",
          },
          {
            question:
              "What is prop drilling, and how do you avoid it?",
            answer:
              "Prop drilling is passing a prop through layers of components that don't use it, just so a nested one can receive it. To avoid it, try composition by passing the element down as children, or move state closer. For widely shared values, use Context.",
          },
          {
            question:
              "When would you pass elements as props instead of using children?",
            answer:
              "When a component has more than one slot to fill, children only covers one. A layout might take header, sidebar and footer props that each receive JSX: <Layout header={<Nav />} sidebar={<Menu />}>. You then render them where you want. Use children for the main content and named props for the extra slots.",
          },
          {
            question:
              "How do you set default values for props?",
            answer:
              "Use default parameter values when destructuring: function Button({ size = 'md', disabled = false }). The default applies when the prop is undefined, not when it's null. defaultProps is removed for function components in React 19.",
          },
          {
            question:
              "What are PropTypes, and what do you use instead today?",
            answer:
              "PropTypes checked prop types at runtime and logged a console warning in development when they were wrong. React 19 no longer checks them on function components. Today the standard way is TypeScript, which catches mistakes in the editor and at build time and documents the component's API.",
          },
          {
            question:
              "When should you split a component into smaller ones?",
            answer:
              "Split when a component does too many things, gets hard to read, or needs a long list of props. Common reasons are a separate section like a nav bar, something you'll reuse, or a piece with its own state or logic. Don't split too early: extract when there's a real reason, not just to make files small.",
          },
          {
            question:
              "What kinds of components do you usually end up with?",
            answer:
              "Informally, three kinds. Presentational components just receive props and render UI. Stateful components hold state and logic and pass it down. Structural components handle layout, like a page or sidebar. These aren't React terms, just a useful way to think: keep state in a few parents and make most components presentational.",
          },
          {
            question:
              "Is it wrong to nest components in React?",
            answer:
              "Using a component inside another component's JSX is totally normal. What's wrong is defining a component function inside another component. The inner function is a new component on every render, so React unmounts and remounts it each time, losing its state. Declare components at the top level of the module.",
          },
          {
            question:
              "Where should constants, objects and style objects be defined?",
            answer:
              "If a value doesn't depend on props or state, define it outside the component. Code inside the component runs on every render, so an object defined there is recreated each time with a new reference. Defining option lists, style objects and config outside avoids needless work and keeps references stable.",
          },
          {
            question:
              "How would you approach building a new feature or app in React?",
            answer:
              "Start from the UI: break it into a component tree. Build a static version first, with props only. Then decide what needs to be state and which component should own it, lifting state up when siblings share it. Add effects and data fetching last.",
          },
        ],
      },
      {
        slug: "state-and-events",
        name: "State, Events and Forms",
        description:
          "useState and how updates behave, immutable updates, event handlers, controlled inputs, derived state, lifting state and choosing where state lives.",
        cards: [
          {
            question:
              "What is state, and when should something be state?",
            answer:
              "State is data a component remembers between renders that should update the screen when it changes. If a value doesn't change, make it a constant. If it can be computed from other state or props, compute it. If it changes but doesn't affect the UI, like a timer id, use a ref.",
          },
          {
            question:
              "What does useState return and how do you use it?",
            answer:
              "useState(initialValue) returns the current value and a setter: const [count, setCount] = useState(0). The initial value is only used on the first render. Calling setCount(5) stores the new value and re-renders the component.",
          },
          {
            question:
              "How does useState differ from an ordinary variable in a component?",
            answer:
              "A regular variable is recreated on every render, so it resets, and changing it doesn't tell React to render again. State is stored by React between renders, and the setter both saves the new value and schedules a re-render. Something that must persist but not affect the screen, like a timer id, belongs in a ref.",
          },
          {
            question:
              "Why can't you change state directly?",
            answer:
              "Reassigning or mutating state, like count = 5 or items.push(x), doesn't tell React anything changed, so it doesn't re-render. React also compares old and new values by reference, so changing the same array in place looks like no change. Always call the setter with a new value.",
          },
          {
            question:
              "Does calling a setter update the state immediately?",
            answer:
              "No. A setter queues the update and React re-renders later with the new value. Each render sees a fixed snapshot of state, so console.log(count) right after setCount(count + 1) prints the old value. Calling setCount(count + 1) three times in one handler only adds one, because each call sees the same count.",
          },
          {
            question:
              "When should you use the functional form of a state setter?",
            answer:
              "Use it whenever the new state depends on the previous state: setCount(c => c + 1). React passes in the latest value, so several updates in one handler stack correctly, while setCount(count + 1) uses the value captured by that render, which may be stale.",
          },
          {
            question:
              "How do you update objects and arrays in state?",
            answer:
              "Create a new object or array and pass it to the setter. For objects, spread the old one and override: setUser({ ...user, name }). To add to an array use [...items, item], to remove use filter, and to change one item use map. Avoid push, splice and direct assignment, which mutate the existing value.",
          },
          {
            question:
              "Should related values go in one state object or in separate state variables?",
            answer:
              "Group values that change together, such as the fields of a form, and keep unrelated values in separate state variables so each update stays simple. With one object you must copy the rest when updating one field: setForm({ ...form, name }). If values depend on each other, like status and error, consider useReducer.",
          },
          {
            question:
              "What happens to a component's state when it re-renders, and when is it reset?",
            answer:
              "State is kept between re-renders: React stores it for each component instance. It resets when the component unmounts, or when React treats it as a different instance, such as when its key changes or it appears in a different place in the tree.",
          },
          {
            question:
              "What is lazy initial state in useState?",
            answer:
              "If the initial value is expensive to compute, pass a function: useState(() => readFromStorage()). React calls it only on the first render. With useState(readFromStorage()), the function runs on every render. Pass the function itself, not its result.",
          },
          {
            question:
              "What's the catch with initializing state from a prop?",
            answer:
              "The initial value is read only on the first render, so later changes to the prop don't update the state. useState(props.value) copies the value once. If the state should follow the prop, use the prop directly. To reset the state when something changes, give the component a key tied to that value.",
          },
          {
            question:
              "How do you pass an event handler, and what's wrong with onClick={handle()}?",
            answer:
              "Pass the function itself, not a call to it: onClick={handleClick}. With handle() in the braces, the function runs during render, which can cause a render loop. To pass arguments, wrap it in an arrow function: onClick={() => handleDelete(id)}.",
          },
          {
            question:
              "How does React handle events, and how do they differ from DOM events?",
            answer:
              "React wraps the native event in a synthetic event that works the same across browsers. Handlers are camelCase props like onClick and onChange. Call e.preventDefault() to stop default behavior, like a form reloading the page, and e.stopPropagation() to stop bubbling to parents.",
          },
          {
            question:
              "What's the difference between controlled and uncontrolled inputs?",
            answer:
              "A controlled input keeps its value in React state: <input value={name} onChange={e => setName(e.target.value)} />. React is the single source of truth, so validation and resetting are easy. An uncontrolled input keeps its value in the DOM, and you read it with a ref when needed.",
          },
          {
            question:
              "How do you handle a form submission in React?",
            answer:
              "Put an onSubmit handler on the form, not an onClick on the button, so Enter works too. In it, call e.preventDefault() to stop the page reloading, then validate and send the data. Track loading and error state, and reset by setting state back to its initial values.",
          },
          {
            question:
              "What is derived state, and why should you avoid duplicating state?",
            answer:
              "Derived state is a value you can calculate from existing state or props, like a filtered list or a total. Compute it during render: const total = items.reduce(...). Don't store it in another useState, because then you must keep two values in sync. Store the minimum and derive the rest.",
          },
          {
            question:
              "What does lifting state up mean?",
            answer:
              "When sibling components need the same data, you move the state to their closest common parent. It passes the value down as props, and passes handlers down so children can update it. Lift only as far as needed, because the higher the state, the more components re-render.",
          },
          {
            question:
              "How do you manage state in a large app, and when is state local or global?",
            answer:
              "Keep state as local as possible with useState, and lift it to the closest common parent only when siblings need it. Use Context for global values that rarely change, like the theme or logged-in user. When global state gets complex, use a store such as Redux Toolkit or Zustand. Server data is usually best handled by a library like TanStack Query.",
          },
          {
            question:
              "How do you decide which component should own a piece of state?",
            answer:
              "Find every component that uses the state, then put it in their closest common parent. If only one component uses it, keep it there. Also ask whether it can be derived instead of stored, and consider the URL if it should be shareable, like filters or a selected page.",
          },
          {
            question:
              "What are common naming conventions for handlers and state?",
            answer:
              "Name state and its setter as a pair: [items, setItems]. Name handlers inside a component with a handle prefix, like handleAddItem, and callback props with an on prefix, like onAddItem. These are conventions, not rules, but they make code easier to read.",
          },
        ],
      },
      {
        slug: "how-react-renders",
        name: "How React Renders",
        description:
          "Render triggers and phases, the virtual DOM, reconciliation and keys, Fiber, batching, pure render logic and the tools for avoiding extra re-renders.",
        cards: [
          {
            question:
              "What triggers a render in React?",
            answer:
              "There are two triggers: the initial render of the app, and a state update. A state update re-renders that component and, by default, all of its children, not the whole app. Changing a plain variable or a ref triggers nothing.",
          },
          {
            question:
              "What are the phases of a React update, and what happens when you call a setter?",
            answer:
              "Calling a setter doesn't change state immediately. React queues the update and schedules a render. In the render phase it calls your components and compares the result with the previous tree. In the commit phase it applies only the needed changes to the DOM. Then the browser paints.",
          },
          {
            question:
              "What's the difference between the render phase and the commit phase?",
            answer:
              "The render phase is calculation only: React runs your components and compares the new result with the previous one, with no visible effect. The commit phase is when React writes the changes to the DOM, and it happens in one go so the user never sees a half-updated UI. Effects run after commit.",
          },
          {
            question:
              "Does a re-render mean the DOM is updated?",
            answer:
              "No. A re-render means React called your component again and compared the result with the previous one. Only the differences are written to the DOM. If the output is identical, the DOM isn't touched. Re-rendering is usually cheap; writing to the DOM is the expensive part.",
          },
          {
            question:
              "Why do child components re-render when a parent re-renders?",
            answer:
              "By default, React re-renders all children of a component that rendered, even if their props are unchanged, because it can't know whether they depend on something that changed. Usually that's fine. For an expensive child, wrap it in React.memo so it's skipped when its props are the same.",
          },
          {
            question:
              "What is the virtual DOM?",
            answer:
              "The virtual DOM is the tree of React elements your components return, a lightweight description of the UI. On a state change React builds a new tree, compares it with the old one and applies only the differences to the real DOM. The value is that you describe the UI and React works out what to update.",
          },
          {
            question:
              "What is reconciliation, and what are the rules of the diffing algorithm?",
            answer:
              "Reconciliation is how React decides what changed between two renders so it can reuse the existing DOM. If the element type at a position differs, React destroys the old subtree, including state, and builds a new one. If the type is the same, it keeps the state and updates the props. In lists, keys tell React which item is which.",
          },
          {
            question:
              "How can you use the key prop to reset a component's state?",
            answer:
              "A key identifies an instance. If an element at the same position gets a different key, React creates a fresh instance and its state resets. So <Profile key={userId} /> cleanly resets a form whenever the selected user changes, without an effect.",
          },
          {
            question:
              "What is Fiber?",
            answer:
              "Fiber is React's internal engine for rendering. Each component instance has a fiber, a long-lived object that stores its props, state and pending work. Fiber makes it possible to split rendering into chunks and prioritize urgent updates.",
          },
          {
            question:
              "How is the Fiber tree different from the React element tree?",
            answer:
              "Elements are immutable, short-lived objects recreated on every render, and they describe what you want. Fibers are long-lived, mutable internal nodes that represent actual component instances and hold their state.",
          },
          {
            question:
              "What is concurrent rendering, and why does it matter?",
            answer:
              "The render phase has no side effects on the screen, so React can pause or discard it. Features like startTransition and Suspense use this to keep the UI responsive, so an urgent update like typing can interrupt a slow render. Ordinary updates run straight through.",
          },
          {
            question:
              "What rules must render logic follow?",
            answer:
              "Render logic is the code at the top level of a component function, and it must be pure: the same props, state and context give the same output. It must not make API calls, start timers, touch the DOM, mutate outside variables or set state. Side effects belong in event handlers or useEffect.",
          },
          {
            question:
              "What does it mean for a component to be pure, and why does React care?",
            answer:
              "A pure function returns the same output for the same input and has no side effects. A pure component returns the same JSX for the same props, state and context. React relies on this to render components more than once or skip renders. StrictMode's double render exposes impure code.",
          },
          {
            question:
              "What is state update batching?",
            answer:
              "React groups several state updates into one re-render instead of rendering after each. In a click handler that calls setA and setB, there is one render with both changes. Since React 18 this batching is automatic everywhere, including timeouts and promises.",
          },
          {
            question:
              "Why shouldn't you call a component as a regular function?",
            answer:
              "Writing Button() instead of <Button /> runs the function inline as part of the caller. It doesn't create a separate component instance, so it gets no state or effects of its own, and its hooks become part of the parent's, which can break the rules of hooks. Always render components with JSX.",
          },
          {
            question:
              "Why is setting state during render a problem?",
            answer:
              "Setting state in the component body triggers another render, which sets state again, so you get an infinite loop and a too many re-renders error. Do the update in an event handler or an effect, or derive the value during render instead.",
          },
          {
            question:
              "What does React.memo do, and when is it useful?",
            answer:
              "React.memo wraps a component so React skips re-rendering it when its props are shallow-equal to last time, even if the parent re-rendered. It helps when a component is expensive. It only works if props are stable, so function and object props need useCallback or useMemo.",
          },
          {
            question:
              "What's the difference between useMemo and useCallback?",
            answer:
              "useMemo caches the result of a calculation between renders: useMemo(() => sort(items), [items]). useCallback caches the function itself so it keeps the same identity. Use them for expensive work or to keep stable references for memoized children. Don't add them by default.",
          },
          {
            question:
              "How do you improve the performance of a React application?",
            answer:
              "Measure first with the React DevTools Profiler, because most apps don't need much. Then reduce unnecessary re-renders: keep state local, and use React.memo, useMemo and useCallback where the Profiler shows a real cost. Split code with React.lazy.",
          },
        ],
      },
      {
        slug: "effects-and-data-fetching",
        name: "Effects and Data Fetching",
        description:
          "Component lifecycle, useEffect and its dependency array, cleanup, StrictMode, fetching with loading and error states, race conditions, and when you don't need an effect.",
        cards: [
          {
            question:
              "What are the phases of a component's lifecycle?",
            answer:
              "Mount, update and unmount. On mount the component is created and renders for the first time. It re-renders when its state, props or context change. On unmount React removes it from the DOM, and effect cleanups run, which is where you remove listeners and clear timers.",
          },
          {
            question:
              "How do useEffect and class lifecycle methods relate?",
            answer:
              "Roughly, useEffect(fn, []) is componentDidMount, an effect with dependencies is like componentDidUpdate, and its cleanup is like componentWillUnmount. It's only an approximation: an effect is better seen as synchronizing the component with something outside React whenever its dependencies change.",
          },
          {
            question:
              "What is a side effect in React, and where can you create one?",
            answer:
              "A side effect is anything a component does outside of rendering: fetching data, timers, subscribing to events, writing to localStorage. Side effects can't run during render. Put them in event handlers when a user action causes them, or in useEffect when they must stay in sync while the component is on screen.",
          },
          {
            question:
              "What does useEffect do, and when does it run?",
            answer:
              "useEffect runs a function after React has rendered and updated the DOM, so you can synchronize with something external like an API or a subscription. It takes the function and an optional dependency array. It runs after the first render, and again after renders where a dependency changed.",
          },
          {
            question:
              "What's the difference between no dependency array, an empty one, and one with values?",
            answer:
              "With no array, the effect runs after every render, which is rarely what you want. With an empty array, it runs once after mount, and cleanup runs on unmount. With values like [id], it runs on mount and whenever one of them changes.",
          },
          {
            question:
              "What goes in the dependency array, and what is a stale closure?",
            answer:
              "Every reactive value the effect reads: props, state and variables or functions defined in the component. If you leave one out, the effect keeps using an old value from the render where it was created, called a stale closure. The exhaustive-deps lint rule catches this, so add the dependency rather than silencing the rule.",
          },
          {
            question:
              "What is the cleanup function in useEffect, and when does it run?",
            answer:
              "An effect can return a function that undoes what it did, like clearing an interval or removing an event listener. React runs it before the effect runs again and when the component unmounts. Without cleanup, listeners and timers leak and pile up.",
          },
          {
            question:
              "How would you write an effect that runs a timer?",
            answer:
              "Start the interval inside the effect and return a function that clears it: useEffect(() => { const id = setInterval(() => setSeconds(s => s - 1), 1000); return () => clearInterval(id); }, []). The functional setter avoids depending on the current value. Without the cleanup, the interval keeps running after unmount.",
          },
          {
            question:
              "Why do effects run twice in development?",
            answer:
              "In StrictMode, React mounts, unmounts and remounts each component once in development to check that effects clean up properly. If a fetch or subscription misbehaves when run twice, the effect is missing cleanup. It doesn't happen in production.",
          },
          {
            question:
              "Why can't you pass an async function to useEffect, and how do you fetch data?",
            answer:
              "The effect callback must return nothing or a cleanup function, and an async function always returns a promise. So define an async function inside the effect and call it: useEffect(() => { async function load() { ... } load(); }, [id]). Inside, await the fetch and store the data.",
          },
          {
            question:
              "How do you handle loading and error states when fetching?",
            answer:
              "Track them in state. Set loading to true before the request, store the data on success or an error message on failure, and set loading to false in finally. Render a spinner, an error message or the data. Remember fetch only rejects on network failures, so check res.ok yourself.",
          },
          {
            question:
              "What are the common ways to fetch data in a React app?",
            answer:
              "Three common ways. First, useEffect plus state: simple, but you handle loading, errors and caching yourself. Second, a data library such as TanStack Query or SWR, with caching, retries and loading states built in. Third, framework data loading, like Next.js server components or React Router loaders.",
          },
          {
            question:
              "What is a race condition in data fetching, and how do you prevent it?",
            answer:
              "If the dependency changes quickly, like a search term, several requests are in flight and an older one can finish last and overwrite newer results. Prevent it in the cleanup: set an ignore flag, or call abort() on an AbortController passed to fetch.",
          },
          {
            question:
              "How do you handle the AbortError when you cancel a fetch?",
            answer:
              "Aborting makes the fetch promise reject with an error named AbortError. That isn't a real failure, so ignore it in the catch block: if (err.name !== 'AbortError') setError(err.message).",
          },
          {
            question:
              "What's the difference between useEffect and useLayoutEffect?",
            answer:
              "useLayoutEffect runs synchronously after the DOM updates but before the browser paints, while useEffect runs after the paint. Use useLayoutEffect only when you must measure or adjust the layout before the user sees it, like positioning a tooltip. Default to useEffect.",
          },
          {
            question:
              "When don't you need an effect?",
            answer:
              "Not for data you can calculate during render, like filtering a list. Storing it in state from an effect causes an extra render. Not for reacting to a user action either, which belongs in an event handler. Effects are for synchronizing with external systems.",
          },
          {
            question:
              "Why does an effect run in an infinite loop, and how do you debug it?",
            answer:
              "Usually the effect sets state that's in its own dependencies, there's no dependency array, or a dependency is a new object or function created every render. Log inside the effect to see which dependency changes. Fix it by moving constants outside the component, depending on primitive values, or using useMemo or useCallback.",
          },
          {
            question:
              "Where should constants and API keys go in a React app?",
            answer:
              "Constants like a base URL or an option list go outside the component so they aren't recreated each render. Secret keys must never go in front-end code, because anything bundled into the client is visible to users. Call the API from a server that holds the secret.",
          },
          {
            question:
              "Why use a library like TanStack Query instead of fetching in useEffect?",
            answer:
              "Fetching in useEffect leaves you to write loading and error state, race condition handling, caching and retries by hand. TanStack Query and SWR do all of that, and share and cache server data across components. For simple cases useEffect is fine.",
          },
        ],
      },
      {
        slug: "hooks-refs-and-custom-hooks",
        name: "Hooks, Refs and Custom Hooks",
        description:
          "What hooks are and the rules for using them, how useRef works, and how to write and reuse custom hooks.",
        cards: [
          {
            question:
              "What are hooks, and what are the most common built-in ones?",
            answer:
              "Hooks are functions that let function components use React features like state, effects and context. The common ones are useState for state, useEffect for side effects, useRef for mutable values and DOM nodes, useContext for shared values, and useReducer for complex state. Their names start with use.",
          },
          {
            question:
              "What are the rules of hooks, and why do they exist?",
            answer:
              "Call hooks only at the top level of a function component or a custom hook, never inside loops, conditions or nested functions. React identifies each hook by the order it's called. If the order changes between renders, state gets matched to the wrong hook.",
          },
          {
            question:
              "Why can't you call a hook conditionally, and what do you do instead?",
            answer:
              "A conditional hook changes the order of hook calls between renders, so React gives the wrong stored value to later hooks. Always call the hook, and put the condition inside it or in the code that uses the result. Or split the part with the hook into a child component and render that conditionally.",
          },
          {
            question:
              "What does useRef return, and how is it different from state?",
            answer:
              "useRef(initial) returns an object { current: initial } that stays the same across renders. Changing ref.current doesn't trigger a re-render, unlike state. Use it to hold a DOM element or a value that must persist without rendering, like a timer id. Use state for anything shown on screen.",
          },
          {
            question:
              "How do you use a ref to access a DOM element?",
            answer:
              "Create a ref with useRef(null) and attach it: <input ref={inputRef} />. After rendering, React sets inputRef.current to the DOM node. Use it in an effect or event handler, for example inputRef.current.focus(), for things like focus, scrolling or measuring.",
          },
          {
            question:
              "How do you pass a ref to a child component?",
            answer:
              "In React 19, ref is a normal prop on function components. The parent passes ref={inputRef} and the child hands it to a DOM element: function Field({ ref }) { return <input ref={ref} />; }. Before React 19 you had to wrap the child in forwardRef.",
          },
          {
            question:
              "What is a custom hook, and when should you write one?",
            answer:
              "A custom hook is a function whose name starts with use and that calls other hooks, so you can reuse stateful logic across components. Write one when several components need the same state and effects, such as form handling or fetching. It returns whatever the caller needs.",
          },
          {
            question:
              "Do two components that use the same custom hook share state?",
            answer:
              "No. A custom hook shares logic, not state. Each call creates its own state and effects for the component that calls it, just as if the code had been written inline. If you want components to share the same data, lift the state to a common parent, or use context or a store.",
          },
          {
            question:
              "Why do custom hooks have to start with use?",
            answer:
              "It's a convention that tooling relies on. The lint plugin checks the rules of hooks only for functions named use something, and the name tells readers the function calls hooks and can't be called conditionally.",
          },
          {
            question:
              "How would you write a custom hook that persists state in localStorage?",
            answer:
              "Wrap useState with a lazy initial value read from localStorage, and an effect that writes when the value changes: const [value, setValue] = useState(() => JSON.parse(localStorage.getItem(key)) ?? initial); useEffect(() => { localStorage.setItem(key, JSON.stringify(value)); }, [key, value]); return [value, setValue]. Components use it like useState.",
          },
          {
            question:
              "Can you share logic that has no state or effects, and when is a hook the wrong choice?",
            answer:
              "Yes. If the logic doesn't use any React features, such as formatting a date or calculating a total, write a normal JavaScript function and import it. A hook is only needed when the logic calls other hooks. If what you share is UI, use a component. Making everything a hook makes simple code harder to test and read.",
          },
          {
            question:
              "How would you write a custom hook for debouncing a value?",
            answer:
              "Keep the debounced value in state and update it from a timer in an effect: function useDebounce(value, delay) { const [debounced, setDebounced] = useState(value); useEffect(() => { const id = setTimeout(() => setDebounced(value), delay); return () => clearTimeout(id); }, [value, delay]); return debounced; }. Each new value clears the previous timer.",
          },
        ],
      },
      {
        slug: "usereducer-and-context",
        name: "useReducer and Context",
        description:
          "When and how to use useReducer, reducer design, modelling async status and timers, and sharing state with Context without prop drilling.",
        cards: [
          {
            question:
              "What is useReducer, and when do you use it instead of useState?",
            answer:
              "useReducer manages state through a reducer function: you dispatch actions describing what happened, and the reducer calculates the next state. Use it when state is complex or several values change together. useState is simpler for independent values. A reducer keeps update logic in one place, which is easier to test.",
          },
          {
            question:
              "What does useReducer take and return?",
            answer:
              "const [state, dispatch] = useReducer(reducer, initialState). The reducer is a function (state, action) => newState. Calling dispatch(action) runs the reducer with the current state, and the component re-renders with the result.",
          },
          {
            question:
              "What does an action look like, and how is a reducer usually written?",
            answer:
              "An action is a plain object with a type and an optional payload: { type: 'added', payload: item }. The reducer usually uses a switch on action.type, and each case returns a new state: return { ...state, items: [...state.items, action.payload] }. The default case should throw for unknown actions.",
          },
          {
            question:
              "What rules must a reducer follow?",
            answer:
              "It must be pure: the same state and action always give the same result, with no API calls, timers or random values. Never mutate the old state; return a new object. That's why it's usually defined outside the component.",
          },
          {
            question:
              "How do you reset reducer state?",
            answer:
              "Keep the starting state in a constant like initialState, and handle a reset action by returning it: case 'reset': return initialState. That's one line instead of setting several useState values back one by one.",
          },
          {
            question:
              "How would you model loading, success and error with a reducer?",
            answer:
              "Keep a status field in state, like 'idle', 'loading', 'ready' or 'error'. Dispatch an action before the request, one with the data on success, and one on failure. The UI renders by status. This avoids impossible combinations, like loading and error both true, which separate booleans allow.",
          },
          {
            question:
              "Why put calculations inside the reducer instead of in event handlers?",
            answer:
              "The reducer has the latest state and knows the rules of the app, so keeping transitions there puts the logic in one place. A handler only says what happened, like an answer was selected, and the reducer decides how score and status change. Spreading that math across handlers makes it easy to miss a case.",
          },
          {
            question:
              "How would you build a countdown timer with useReducer and useEffect?",
            answer:
              "Keep secondsRemaining in reducer state. An effect starts a setInterval that dispatches { type: 'tick' } every second and returns a function that clears it. The reducer decrements the value on tick, and sets status to 'finished' at 0.",
          },
          {
            question:
              "What problem does Context solve?",
            answer:
              "Context lets a parent make a value available to any component below it without passing props through every level. That solves prop drilling for data many components need, like the current user or theme. You create it with createContext, wrap the tree in a provider, and read it with useContext.",
          },
          {
            question:
              "How do you create and use a context?",
            answer:
              "Create it with const ThemeContext = createContext(defaultValue). Wrap the tree in <ThemeContext value={theme}> (earlier React versions use ThemeContext.Provider). Read it in any descendant with useContext(ThemeContext). When the value changes, every component reading it re-renders.",
          },
          {
            question:
              "What are the performance caveats of Context?",
            answer:
              "Every component that reads a context re-renders when its value changes, even if it uses only part of it. Passing a new object as the value each render, like value={{ user, setUser }}, re-renders consumers every time. Memoize the value, and keep frequently changing values out of context.",
          },
          {
            question:
              "How do you combine useReducer and Context?",
            answer:
              "Hold state with useReducer in a provider component, then provide state and dispatch through context. Components anywhere below read state and call dispatch without prop drilling. It's a lightweight, Redux-like setup that suits app-wide state of moderate size.",
          },
          {
            question:
              "When would you use Redux or Zustand instead of Context?",
            answer:
              "Context passes a value down the tree but isn't a full state tool: any change re-renders all its consumers. For state that changes often or is read by many components, use a store like Redux Toolkit or Zustand, where components subscribe to just the slice they need. For theme or auth, Context is enough.",
          },
        ],
      },
      {
        slug: "react-router",
        name: "React Router",
        description:
          "Client-side routing in a single-page app: routes, links, nested and layout routes, URL params and query strings, navigation, and common production issues.",
        cards: [
          {
            question:
              "What is client-side routing, and how does a single-page app navigate without reloading?",
            answer:
              "In an SPA, the browser loads one HTML page, and JavaScript changes what's shown when the URL changes. The router updates the address bar with the History API without a request, then renders the component that matches. React Router implements this with routes, Link and hooks like useParams.",
          },
          {
            question:
              "What is a route, and how do you set up basic routing with React Router?",
            answer:
              "A route maps a URL pattern to a component. You wrap the app in BrowserRouter, put Routes where pages appear, and add a Route for each page: <Route path=\"/about\" element={<About />} />. Path \"*\" matches anything unmatched, so it's used for a 404 page.",
          },
          {
            question:
              "Why use Link instead of an anchor tag?",
            answer:
              "A regular <a href> makes the browser request a new page from the server, reloading the whole app and losing in-memory state. Link renders an anchor but intercepts the click, updates the URL through the History API and lets the router render the new page, so there is no reload. Use a plain a tag for external sites.",
          },
          {
            question:
              "What's the difference between Link and NavLink?",
            answer:
              "Both navigate without a page reload. NavLink also knows whether its destination matches the current URL, so it adds an active class you can style. Use NavLink for menus where you highlight the current page, and Link everywhere else.",
          },
          {
            question:
              "Where should the navigation bar go, and how do you structure shared layouts?",
            answer:
              "Navigation shown on many pages belongs inside the router but outside the individual pages. Use a layout route: a parent Route that renders the shared UI, like a header, plus an Outlet where the matching child page appears. Pages don't repeat the layout.",
          },
          {
            question:
              "What are nested routes and how does Outlet work?",
            answer:
              "You nest child Route elements inside a parent Route, and the child's path continues the parent's. The parent must render <Outlet /> where the matching child goes. That lets a section like a dashboard keep its sidebar while the content changes.",
          },
          {
            question:
              "What is an index route?",
            answer:
              "An index route is the default child of a parent route, shown when the URL matches the parent exactly and no other child matches. You write <Route index element={<Overview />} />, with no path. For example, /dashboard shows the index route's element inside the dashboard layout's Outlet, while /dashboard/settings shows the settings route.",
          },
          {
            question:
              "How do you read dynamic URL parameters?",
            answer:
              "Declare a dynamic segment with a colon in the path, like /users/:id, and read it with useParams: const { id } = useParams(). Params are always strings. They identify which resource the page shows, so the URL can be shared.",
          },
          {
            question:
              "What's the difference between URL params and query strings?",
            answer:
              "Path params, like /users/42, identify a specific resource and are needed for the route to match. Query strings, like ?sort=name&page=2, are optional extras like filters and pagination. Read them with useSearchParams.",
          },
          {
            question:
              "Why would you store state in the URL?",
            answer:
              "State in the URL is shareable, bookmarkable and survives a refresh, and the back button works with it. Filters, search terms and page numbers are good candidates. Don't put sensitive data in the URL.",
          },
          {
            question:
              "How do you navigate programmatically in React Router?",
            answer:
              "useNavigate returns a function: const navigate = useNavigate(); navigate('/orders') moves to a route without a click, for example after a form submit or login. navigate(-1) goes back one step in history, and navigate(1) goes forward. Pass { replace: true } to replace the current history entry instead of adding one.",
          },
          {
            question:
              "What does the Navigate component do, and why use replace?",
            answer:
              "Navigate is a component that redirects when rendered: if (!user) return <Navigate to=\"/login\" replace />. Without replace, the redirect adds a history entry, so pressing back sends the user to the page that redirects them again. replace removes it from history.",
          },
          {
            question:
              "How would you protect routes that require login?",
            answer:
              "Make a wrapper component that checks authentication and either renders the page or redirects: if (!isAuthenticated) return <Navigate to=\"/login\" replace />. Wrap the protected routes with it. This only controls the UI, so the server must still check authorization on every request.",
          },
          {
            question:
              "Why does refreshing or opening a deep link return a 404 on a deployed SPA?",
            answer:
              "The browser requests /users/42 from the server, but the server only has index.html, because the route only exists in JavaScript. Configure the host to return index.html for any path that isn't a real file, called a fallback or rewrite rule. Then the router renders the right page.",
          },
        ],
      },
      {
        slug: "styling-react-apps",
        name: "Styling React Apps",
        description:
          "Inline styles, plain CSS, CSS Modules and global CSS, and CSS-in-JS with styled-components, including how to choose between approaches.",
        cards: [
          {
            question:
              "What are the main ways to style React components?",
            answer:
              "Inline styles with the style prop, plain or Sass CSS files imported into components, CSS Modules for locally scoped class names, CSS-in-JS libraries such as styled-components, and utility frameworks such as Tailwind. None is the one right answer. They trade off scoping, performance, tooling and how much CSS you write.",
          },
          {
            question:
              "How do you use inline styles in JSX, and what are their limits?",
            answer:
              "The style prop takes an object with camelCase properties, so you write two sets of braces: style={{ backgroundColor: 'red', fontSize: 16 }}. Inline styles can't do :hover, media queries or animations. They're good for dynamic values like a computed width, but not for general styling.",
          },
          {
            question:
              "How do you use a regular CSS file in a React component, and what is the downside?",
            answer:
              "Import the file, import './Button.css', and use className on elements, since class is a reserved word in JavaScript. The downside is that plain CSS is global, so two components using the class .title can collide.",
          },
          {
            question:
              "What are CSS Modules and how do they prevent naming conflicts?",
            answer:
              "A CSS Module is a file named Component.module.css whose class names are local to it. The build tool gives each class a unique name, so .title in two modules never clash. You use it with import styles from './Card.module.css' and className={styles.title}.",
          },
          {
            question:
              "Where do you write global CSS, like body fonts or a reset, when using CSS Modules?",
            answer:
              "Put it in a normal global stylesheet such as index.css and import it once in main.jsx. Resets, CSS variables and base styles like body and h1 live there. Inside a CSS Module, a :global block opts selectors out of scoping.",
          },
          {
            question:
              "What is the best way to scope styles to one component?",
            answer:
              "There's no single best way. CSS Modules give scoped class names with no runtime cost and are a safe default. styled-components scope styles too but add a runtime. Tailwind avoids the problem with utility classes. Pick what suits the team and stay consistent.",
          },
          {
            question:
              "What is styled-components, and how do you create a styled component?",
            answer:
              "styled-components is a CSS-in-JS library that lets you write CSS in template literals: const Button = styled.button`padding: 8px; color: white;`. That creates a React component with scoped, generated class names. You use it like any component: <Button onClick={...}>.",
          },
          {
            question:
              "How do you make a styled component's styles depend on props?",
            answer:
              "Interpolate a function that receives the props: background: ${props => props.$primary ? 'blue' : 'gray'}. The $ prefix, like $primary, keeps the prop from being passed to the DOM element. That's how you build variants like size or color.",
          },
          {
            question:
              "How do you write hover states and nested selectors in styled-components?",
            answer:
              "Use & to refer to the component's own class, like in Sass: &:hover { background: red; } or & > span { margin: 0 }. You can also write media queries inside the template. Everything is scoped to that component.",
          },
          {
            question:
              "What do the as prop and styled(Component) do?",
            answer:
              "The as prop renders the same styles with a different element: <Button as=\"a\" href=\"/home\">. styled(Component) wraps an existing component and adds styles, but that component must apply the className prop to its root element.",
          },
          {
            question:
              "How do you apply global styles and themes with styled-components?",
            answer:
              "Define global CSS with createGlobalStyle and render it once near the root. For themes, wrap the app in ThemeProvider with a theme object and read it through props.theme. For simple apps, CSS variables in a global stylesheet are often easier.",
          },
          {
            question:
              "What are the trade-offs of CSS-in-JS like styled-components?",
            answer:
              "Pros: styles scoped automatically, colocated with the component, dynamic styling from props and no dead CSS. Cons: runtime cost since styles are generated and injected while rendering, more complexity with server rendering and React Server Components, and larger bundles.",
          },
          {
            question:
              "Where do you keep a styled component, in the same file or a separate one?",
            answer:
              "If only one component uses it, keep it in the same file, near the component. If several share it, move it to its own file and export it. Name styled components clearly, like StyledButton, to tell them apart from the components that wrap them.",
          },
        ],
      },
      {
        slug: "tailwind-css",
        name: "Tailwind CSS",
        description:
          "Utility-first styling with Tailwind in a React project: how it works, setup in v4, responsive and state variants, layout utilities, reuse and dynamic classes.",
        cards: [
          {
            question:
              "What is Tailwind CSS, and what are its trade-offs?",
            answer:
              "Tailwind is a utility-first CSS framework: you style elements with small classes like flex, p-4 and text-center right in the markup. Pros: fast to build, consistent design, and only the CSS you use ships. Cons: long class lists in JSX and a learning curve.",
          },
          {
            question:
              "How do you set up Tailwind in a Vite project?",
            answer:
              "In Tailwind v4, install tailwindcss and the @tailwindcss/vite plugin, add the plugin to vite.config, and put @import \"tailwindcss\"; in your main CSS file. There's no config file or init step needed, and it finds your files automatically.",
          },
          {
            question:
              "How does Tailwind end up with a small CSS file?",
            answer:
              "Tailwind scans your source files for class names and generates CSS only for the utilities it finds, so unused classes aren't in the production build. The catch is that it only finds complete class names written as plain strings in your code. That has consequences for building class names dynamically.",
          },
          {
            question:
              "Why can't you build Tailwind class names dynamically with string concatenation?",
            answer:
              "Because Tailwind finds classes by scanning your source as text. With className={`bg-${color}-500`}, the full class bg-red-500 never appears, so no CSS is generated. Write complete class names, for example in an object: { primary: 'bg-blue-500', danger: 'bg-red-500' }[variant].",
          },
          {
            question:
              "How do you do responsive design in Tailwind?",
            answer:
              "Tailwind is mobile-first: unprefixed utilities apply at all sizes, and breakpoint prefixes such as sm:, md: and lg: apply from that width and up. So class=\"w-full md:w-1/2\" is full width on small screens and half width from md up. Choose breakpoints where your layout breaks, not for specific devices, and design the small layout first.",
          },
          {
            question:
              "How do you style hover, focus and other states in Tailwind?",
            answer:
              "Prefix the utility with a variant: hover:bg-blue-600, focus:ring-2, disabled:opacity-50. Variants can stack with breakpoints, like md:hover:underline. For dark mode use dark:. This replaces hand-written pseudo-class CSS.",
          },
          {
            question:
              "How do Tailwind's spacing and sizing utilities work?",
            answer:
              "They use a spacing scale: p-4 is 1rem of padding by default, with variants for sides like pt-2 and px-4. Margin works the same with m-. Between children, use gap-* on flex or grid containers.",
          },
          {
            question:
              "What are Tailwind's border-x and border-y utilities, and how do you center things?",
            answer:
              "border-x sets the left and right borders, and border-y sets the top and bottom. To center a block horizontally use mx-auto with a set width. To center content in a flex container use flex with justify-center and items-center.",
          },
          {
            question:
              "How do you build flex and grid layouts in Tailwind?",
            answer:
              "Add flex to the container and control it with flex-row or flex-col, justify-* for the main axis, items-* for the cross axis and gap-*. For grids, use grid with grid-cols-3 and gap-*, and col-span-* on children.",
          },
          {
            question:
              "What are arbitrary values in Tailwind?",
            answer:
              "Square brackets let you use a one-off value that isn't in the scale: w-[320px], bg-[#1a2b3c]. They suit exact designs, but if you repeat the same value, define it in your theme as a named token instead.",
          },
          {
            question:
              "How do you reuse Tailwind styles?",
            answer:
              "The recommended way is to extract a React component, like a Button that takes a variant prop and maps it to class strings, so the classes live in one place. @apply in CSS also works, but Tailwind recommends it only sparingly.",
          },
          {
            question:
              "How do you format Tailwind classes consistently in a team?",
            answer:
              "Use the official prettier-plugin-tailwindcss, which sorts class names into a consistent order on save. Use clsx to combine conditional classes. Editor extensions give autocomplete.",
          },
        ],
      },
      {
        slug: "advanced-react-patterns",
        name: "Advanced React Patterns",
        description:
          "Reusable component design: render props, higher-order components, compound components, portals, cloneElement, outside clicks, plus error boundaries and code splitting.",
        cards: [
          {
            question:
              "What is the render props pattern, and when would you use it?",
            answer:
              "A component receives a function as a prop and calls it to decide what to render, passing its own data to it: <DataList items={items} render={item => <Row item={item} />} />. The component handles the logic and the caller decides how things look. Use it when plain children aren't enough.",
          },
          {
            question:
              "Why are render props less common today?",
            answer:
              "Hooks solved the main problem render props were used for, sharing stateful logic. A custom hook is simpler, with no nesting. Render props are still used when the caller needs control over how each item renders, as in lists and tables.",
          },
          {
            question:
              "What is a higher-order component?",
            answer:
              "A higher-order component, or HOC, is a function that takes a component and returns a new one with extra behavior: const EnhancedList = withLoading(List). It was the main way to reuse logic with class components. Hooks replaced most uses, but you still see HOCs in older code.",
          },
          {
            question:
              "What is the compound component pattern?",
            answer:
              "Compound components are a set of components that work together and share state, like HTML's select and option. A parent such as Menu owns the state and shares it through Context, and children like Menu.Item read it. The user composes them in JSX, which avoids a component with dozens of props.",
          },
          {
            question:
              "How do you implement a compound component?",
            answer:
              "Create a context, make the parent hold the state and wrap its children in the provider, and write each child to read the context with useContext. Attach the children to the parent, Menu.Toggle = Toggle, so users write <Menu><Menu.Toggle /></Menu>.",
          },
          {
            question:
              "What is a React Portal, and when do you use one?",
            answer:
              "A portal renders a component's output into a different DOM node, using createPortal(children, domNode). It still behaves as part of the React tree, so context and events work as usual. Use it for modals and tooltips that must escape a parent's overflow: hidden or z-index, typically rendering into document.body.",
          },
          {
            question:
              "How would you build a reusable modal?",
            answer:
              "Use the compound pattern: a Modal parent keeps the open state and shares it through context, with Modal.Open to open it and Modal.Window to render the content through a portal. Close it with a close button, the Escape key and clicks outside.",
          },
          {
            question:
              "How do you detect a click outside a component?",
            answer:
              "Attach a click listener to the document in an effect, and check whether the click was inside the element: if (ref.current && !ref.current.contains(e.target)) close(). Remove the listener in the cleanup. Package it as a custom hook, useOutsideClick.",
          },
          {
            question:
              "What does cloneElement do, and why is it discouraged?",
            answer:
              "cloneElement(element, props) copies a React element with extra or overridden props. It's discouraged because it's fragile, breaking if the child is wrapped, and it hides where props come from. Prefer render props, context or compound components.",
          },
          {
            question:
              "How do you position a dropdown or context menu next to a button?",
            answer:
              "On click, call getBoundingClientRect() on the clicked element to get its position, store the coordinates in state, and render the menu with position: fixed using them, usually through a portal. Close it on outside click. Libraries like Floating UI handle edge cases for you.",
          },
          {
            question:
              "What is an error boundary?",
            answer:
              "An error boundary is a component that catches errors thrown while rendering its children and shows a fallback UI instead of crashing the whole app. It must still be a class component, so most people use the react-error-boundary package. It doesn't catch errors in event handlers or async code.",
          },
          {
            question:
              "What is code splitting, and how do React.lazy and Suspense do it?",
            answer:
              "Code splitting breaks the bundle into chunks that load on demand, so the first page downloads less JavaScript. const Settings = lazy(() => import('./Settings')) loads a component's code when first rendered, and <Suspense fallback={<Spinner />}> shows a fallback meanwhile. It's commonly done per route.",
          },
          {
            question:
              "How do you share non-stateful logic between components?",
            answer:
              "Use normal JavaScript functions: put the logic in a utility module and import it, for things like formatting or validation. It only needs to be a hook if it uses state or other hooks. Use a function for plain logic, a hook for stateful logic, and a component for shared UI.",
          },
        ],
      },
      {
        slug: "react-scenarios-state-events-and-forms",
        name: "React Scenarios: State, Events and Forms",
        description:
          "Interview scenarios on derived state, lifting state, event bubbling, form handling, validation, duplicate submits, file inputs, input bugs and dark mode, each with a diagnosis and a fix.",
        cards: [
          {
            question:
              "A form stores firstName, lastName and fullName in state. How would you simplify it?",
            answer:
              "fullName is derived state, so it shouldn't be state at all. Storing it means keeping three values in sync, which causes bugs. Keep only firstName and lastName and calculate it during render: const fullName = `${firstName} ${lastName}`;",
          },
          {
            question:
              "A text input won't accept typing after you add value={name}. Why, and how do you fix it?",
            answer:
              "The input is now controlled: React forces it to show value, and without an onChange that updates state, typing seems ignored. Add the handler: <input value={name} onChange={e => setName(e.target.value)} />. Or use defaultValue if you don't need React to own the value.",
          },
          {
            question:
              "How would you handle several text fields without writing a separate change handler for each one?",
            answer:
              "Give each input a name matching its key in a state object, and use one handler with a computed key: function handleChange(e) { const { name, value } = e.target; setForm(f => ({ ...f, [name]: value })); }. Each input is then <input name=\"email\" value={form.email} onChange={handleChange} />.",
          },
          {
            question:
              "A checkbox always saves the string \"on\" instead of true or false. What should change?",
            answer:
              "A checkbox uses the checked property, not value, which defaults to the string \"on\". Bind checked={form.agree} and read e.target.checked in the handler.",
          },
          {
            question:
              "Clicking a delete button inside a clickable card also opens the card. How would you fix it?",
            answer:
              "The click event bubbles from the button up to the card's onClick, so both run. Stop it in the button's handler: <button onClick={e => { e.stopPropagation(); onDelete(id); }}>Delete</button>.",
          },
          {
            question:
              "A search input and a filtered list are sibling components. Where should the query state live?",
            answer:
              "In their closest common parent, because siblings can't share state directly. This is lifting state up. The parent holds the query, passes it and an onChange handler to the input, and computes the filtered list during render for the list component.",
          },
          {
            question:
              "An input loses focus after every keystroke. What are the likely causes?",
            answer:
              "Something makes React treat the input as a new element each render, so it unmounts and recreates it. The usual causes are a component defined inside another component, and a key that changes every render, like Math.random(). Move the component to the top level and use a stable key.",
          },
          {
            question:
              "How would you add client-side validation to a registration form without showing errors too early?",
            answer:
              "Show a field's error only after the user has finished with it: on blur, or after the first submit attempt. Track that with a touched object, and show the error only if touched.email && errors.email. Compute errors from the current values during render, and always validate again on the server.",
          },
          {
            question:
              "How would you prevent duplicate submissions while an async form request is running?",
            answer:
              "Track a submitting state. In the submit handler, return early if it's true, set it to true before the request, and back to false in a finally block. Disable the button too: <button disabled={submitting}>.",
          },
          {
            question:
              "When should a form be reset after submission, and how would you implement it?",
            answer:
              "Reset only after a successful submission. On failure, keep the input so users don't lose what they typed. For a controlled form, set the state back to its initial values: setForm(initialValues). For an uncontrolled form, call e.target.reset().",
          },
          {
            question:
              "How would you build a file input that shows the selected file name and enforces a size limit?",
            answer:
              "File inputs are uncontrolled, so read the file from the change event: const f = e.target.files[0]; if (f.size > 5 * 1024 * 1024) { setError('Max 5MB'); return; } setFile(f). Then show {file && <p>{file.name}</p>}. Enforce the limit on the server too.",
          },
          {
            question:
              "How would you implement dark mode in a React application?",
            answer:
              "Define the colors as CSS variables for each theme and switch themes with a data-theme attribute on the html element. Keep the choice in state, save it to localStorage, and default to the user's prefers-color-scheme. Share the toggle through Context if many components need it.",
          },
        ],
      },
      {
        slug: "react-scenarios-effects-data-and-performance",
        name: "React Scenarios: Effects, Data Fetching and Performance",
        description:
          "Interview scenarios on fetching in effects, fetch errors, cancelling requests, debouncing, optimistic updates, loading states, unnecessary re-renders and production API failures.",
        cards: [
          {
            question:
              "How would you fetch a list of posts when a component first mounts?",
            answer:
              "Use an effect with an empty dependency array and an async function inside it: useEffect(() => { async function load() { try { const res = await fetch('/api/posts'); if (!res.ok) throw new Error(res.status); setPosts(await res.json()); } catch (err) { setError(err); } } load(); }, []). Add an ignore flag set in the cleanup if a late response could overwrite newer data.",
          },
          {
            question:
              "A fetch call returns a 404 response, but the catch block doesn't run. How would you fix it?",
            answer:
              "This is expected: fetch only rejects on network failures, so HTTP errors like 404 and 500 resolve normally. Check the status yourself and throw: if (!res.ok) throw new Error(`HTTP ${res.status}`). Then the catch block runs.",
          },
          {
            question:
              "How would you implement loading, error, empty and success states for a user list?",
            answer:
              "Handle each state explicitly, in order: if (loading) return <Skeleton />; if (error) return <ErrorMessage />; if (users.length === 0) return <p>No users yet.</p>; return <ul>...</ul>. Check error before empty, so a failed request isn't shown as no users.",
          },
          {
            question:
              "When would you use a loading skeleton instead of a spinner?",
            answer:
              "Use a skeleton for content-heavy pages and lists where you know the final layout. It makes the wait feel shorter and reduces layout shift. Use a spinner for short, unpredictable waits or button actions.",
          },
          {
            question:
              "A profile should reload whenever userId changes, but if the user switches quickly the slower first response overwrites the second. How would you fix it?",
            answer:
              "This is a race condition: responses can arrive out of order, and the old one sets state last. Put userId in the dependency array and cancel the previous request in the cleanup: const controller = new AbortController(); fetch(url, { signal: controller.signal }) ... return () => controller.abort(); An ignore flag works too.",
          },
          {
            question:
              "A component unmounts before its fetch finishes. How would you prevent the obsolete request from affecting the UI?",
            answer:
              "Cancel it in the effect's cleanup, which runs on unmount. Create an AbortController in the effect, pass its signal to fetch, call controller.abort() in the cleanup, and ignore the AbortError in catch. A simpler option is an ignore flag.",
          },
          {
            question:
              "A component adds a window resize listener in useEffect. What must its cleanup do?",
            answer:
              "It must call removeEventListener with the same function and event name, otherwise the listener stays after unmount. Define the handler inside the effect so both calls use it: function onResize() {...} window.addEventListener('resize', onResize); return () => window.removeEventListener('resize', onResize);",
          },
          {
            question:
              "How would you avoid sending an API request on every keystroke in a search field?",
            answer:
              "Debounce the input: wait until the user stops typing for around 300ms, then fetch. Use a useDebounce hook that sets a timer in an effect and clears it in the cleanup, and run the fetch on the debounced value. Also ignore older requests so a slow one can't overwrite a newer one.",
          },
          {
            question:
              "How would you implement an optimistic toggle, such as a like button, that may fail on the server?",
            answer:
              "Update the UI immediately, send the request, and roll back if it fails: const prev = liked; setLiked(!prev); try { await api.toggleLike(id); } catch { setLiked(prev); }. The UI feels instant, but you must handle failures and double clicks. React 19 has useOptimistic for this.",
          },
          {
            question:
              "A child component re-renders whenever an unrelated parent counter changes. How would you investigate and fix it?",
            answer:
              "This is the default behavior: when a parent re-renders, all its children re-render. Confirm with the React DevTools Profiler. Then move the counter state into its own small component, or wrap the child in React.memo if its props are stable.",
          },
          {
            question:
              "How would you investigate a React component that re-renders too frequently?",
            answer:
              "Use the React DevTools Profiler to see what rendered and why. Common causes are state placed too high, new object or function props every render, and a context value that changes often. Fix it by moving state down, splitting components, or adding React.memo where the Profiler shows a real cost.",
          },
          {
            question:
              "Your API call works locally but fails in production. What do you check first?",
            answer:
              "Start with what the browser actually did. Check the Network tab for the real request URL and status. Check the API base URL: is it still localhost, or is the environment variable missing in production? In Vite, variables need the VITE_ prefix and are set at build time. Then check CORS and the server logs.",
          },
        ],
      },
    ],
  },
  {
    slug: "sql",
    name: "SQL",
    description:
      "Practical SQL and PostgreSQL for junior full-stack interviews: core syntax, joins and pagination, Postgres types and constraints, using Postgres from Node, and query performance.",
    sets: [
      {
        slug: "sql-syntax-basics",
        name: "SQL Syntax Basics",
        description:
          "How to write everyday SQL: reading, filtering, sorting, grouping, inserting, updating, deleting, creating and changing tables, joins, subqueries, CASE and common functions.",
        cards: [
          {
            question:
              "What are the main categories of SQL statements?",
            answer:
              "DDL (data definition) defines structure: CREATE, ALTER, DROP. DML (data manipulation) changes data: INSERT, UPDATE, DELETE. SELECT reads data, and some people call that DQL. DCL (data control) handles permissions with GRANT and REVOKE. Transaction control is BEGIN, COMMIT and ROLLBACK.",
          },
          {
            question:
              "How do you retrieve data from a table?",
            answer:
              "Use SELECT with the columns you want and FROM with the table: SELECT name, email FROM users; SELECT * returns every column, which is fine for exploring but wasteful in app code. You can rename output with an alias, like SELECT price * quantity AS line_total. Without ORDER BY, rows come back in no guaranteed order.",
          },
          {
            question:
              "How would you write a SQL query that selects, filters, sorts and limits rows?",
            answer:
              "SELECT name, email FROM users WHERE age > 18 ORDER BY name ASC LIMIT 10; Name the columns you need instead of SELECT *. Without ORDER BY, LIMIT returns an arbitrary set of rows.",
          },
          {
            question:
              "How do you filter rows with conditions?",
            answer:
              "Use WHERE with comparison operators: =, <> (not equal), <, >, <=, >=. Combine conditions with AND, OR and NOT: SELECT * FROM products WHERE price < 20 AND (category = 'books' OR category = 'games'); Use parentheses when you mix AND and OR, because AND binds tighter. Text goes in single quotes.",
          },
          {
            question:
              "How do you filter by a list of values or a range?",
            answer:
              "IN matches any value in a list: WHERE status IN ('pending', 'shipped'), which is shorter than several ORs. BETWEEN matches a range and includes both ends: WHERE price BETWEEN 10 AND 20. NOT IN excludes a list, but if the list contains a NULL it matches nothing.",
          },
          {
            question:
              "How do you search for text that matches a pattern?",
            answer:
              "Use LIKE with wildcards: % matches any number of characters and _ matches exactly one. WHERE name LIKE 'An%' finds names starting with An, and LIKE '%an%' finds names containing an. LIKE is case-sensitive in Postgres; ILIKE ignores case. A pattern starting with % can't use a normal index, so it's slow on big tables.",
          },
          {
            question:
              "Why does column = NULL never match anything in SQL, and what should you use instead?",
            answer:
              "NULL means unknown, and comparing anything to an unknown gives unknown, not true, so the row is never returned. That's true even for NULL = NULL. Use IS NULL or IS NOT NULL instead. Also, a row with a NULL won't match comparisons like column <> 5 either.",
          },
          {
            question:
              "How do you sort results by more than one column?",
            answer:
              "List the columns in ORDER BY, each with its own direction: ORDER BY last_name ASC, first_name ASC sorts by last name, then breaks ties by first name. ORDER BY created_at DESC puts the newest first. ASC is the default. For pagination, add a unique column like id last, so equal rows always come back in the same order.",
          },
          {
            question:
              "How do you remove duplicate values from query results?",
            answer:
              "SELECT DISTINCT city FROM users returns each city once. With several columns, DISTINCT applies to the combination. To count unique values, use COUNT(DISTINCT city). DISTINCT only changes the output, not the table. If you add it just to hide duplicates from a join, check the join first, because it's probably matching too many rows.",
          },
          {
            question:
              "In what order are a query's clauses written, and in what order does the database run them?",
            answer:
              "You write SELECT, FROM, JOIN, WHERE, GROUP BY, HAVING, ORDER BY, LIMIT. The database runs FROM and JOIN first, then WHERE, GROUP BY, HAVING, SELECT, ORDER BY and LIMIT. That's why you can't use a SELECT alias in WHERE, because WHERE runs before SELECT, but you can in ORDER BY. It's also why aggregates go in HAVING, not WHERE.",
          },
          {
            question:
              "What are aggregate functions and GROUP BY used for?",
            answer:
              "Aggregate functions (COUNT, SUM, AVG, MIN, MAX) compute one value from many rows. GROUP BY gives one result per group: SELECT customer_id, COUNT(*) AS orders FROM orders GROUP BY customer_id. WHERE filters rows before grouping and HAVING filters the groups afterward.",
          },
          {
            question:
              "What's the difference between COUNT(*), COUNT(column) and COUNT(DISTINCT column)?",
            answer:
              "COUNT(*) counts rows, whatever they contain. COUNT(phone) counts only rows where phone isn't NULL. COUNT(DISTINCT phone) counts the different non-NULL values. For example, COUNT(*) on an orders table is the number of orders, and COUNT(DISTINCT user_id) is the number of customers who ordered.",
          },
          {
            question:
              "How would you find duplicate rows in a table using SQL?",
            answer:
              "Group by the columns that define a duplicate and keep only groups with more than one row: SELECT email, COUNT(*) FROM users GROUP BY email HAVING COUNT(*) > 1. HAVING is needed because the count only exists after grouping. To prevent duplicates in future, add a unique constraint.",
          },
          {
            question:
              "How do you write a join between tables?",
            answer:
              "Name the second table after JOIN and say how rows match with ON: SELECT o.id, o.total, u.name FROM orders o JOIN users u ON u.id = o.user_id; The short names o and u are table aliases. JOIN on its own means INNER JOIN. For a third table, add another JOIN. You usually join a foreign key to a primary key.",
          },
          {
            question:
              "How do you use a subquery?",
            answer:
              "A subquery is a SELECT inside another query, in parentheses. For example, SELECT * FROM users WHERE id IN (SELECT user_id FROM orders WHERE total > 100) finds users with a big order. Many subqueries can also be written as joins.",
          },
          {
            question:
              "How do you combine the results of two queries into one list?",
            answer:
              "Use UNION: SELECT email FROM customers UNION SELECT email FROM newsletter_subscribers returns one combined list with duplicates removed. UNION ALL keeps duplicates and is faster. Both queries must return the same number of columns with compatible types.",
          },
          {
            question:
              "How do you write if/else logic in a SQL query?",
            answer:
              "Use a CASE expression: SELECT name, CASE WHEN score >= 90 THEN 'A' WHEN score >= 80 THEN 'B' ELSE 'C' END AS grade FROM students; The first true condition wins, and without ELSE unmatched rows get NULL.",
          },
          {
            question:
              "Which string functions do you use most in SQL?",
            answer:
              "Joining text: first_name || ' ' || last_name, or concat(first_name, ' ', last_name). Case: lower(email) and upper(code). Length: length(name). Cleaning: trim(name) removes surrounding spaces. Replacing: replace(slug, '-', ' '). A common use is a case-insensitive comparison like lower(email) = lower($1).",
          },
          {
            question:
              "How do you work with dates and times in SQL?",
            answer:
              "now() gives the current timestamp. You can add or subtract intervals: WHERE created_at > now() - interval '7 days' finds the last week. date_trunc('month', created_at) rounds down to the start of the month, which is how you group by month. EXTRACT(year FROM created_at) pulls out one part. Store moments as timestamptz.",
          },
          {
            question:
              "How do you convert a value from one type to another?",
            answer:
              "Use CAST(value AS type), like CAST('42' AS integer), or Postgres's shorter :: syntax: '42'::integer. It fails with an error if the value can't convert, such as 'abc'::integer. A common use is COUNT(*)::int, so Node receives a number instead of a string.",
          },
          {
            question:
              "How do you add data to a table?",
            answer:
              "Use INSERT INTO with the columns and matching values: INSERT INTO users (email, name) VALUES ('ana@example.com', 'Ana'); Columns you leave out get their DEFAULT. In Postgres, add RETURNING id to get the new id back.",
          },
          {
            question:
              "How do you copy the results of a query into a table?",
            answer:
              "Use INSERT with a SELECT instead of VALUES: INSERT INTO archived_orders (id, user_id, total) SELECT id, user_id, total FROM orders WHERE created_at < '2025-01-01'; The selected columns must line up with the column list. It's handy for archiving.",
          },
          {
            question:
              "How do you change existing data?",
            answer:
              "Use UPDATE with SET and a WHERE clause: UPDATE users SET name = 'Ana Lopez', updated_at = now() WHERE id = 7; Without WHERE, every row is updated, which is the classic disaster. Test the WHERE with a SELECT first.",
          },
          {
            question:
              "How do you delete data from a table?",
            answer:
              "DELETE FROM users WHERE id = 7; removes the matching rows. Forgetting WHERE deletes every row, so check with a SELECT first. TRUNCATE empties a table quickly, and DROP TABLE removes the table itself.",
          },
          {
            question:
              "How do you create a new database?",
            answer:
              "CREATE DATABASE handbook; creates an empty database, and DROP DATABASE handbook; deletes it with everything inside, so be careful. In psql, switch to it with \\c handbook, or point your app's connection string at it. Each environment (development, test, production) normally gets its own database.",
          },
          {
            question:
              "How do you create a table?",
            answer:
              "Use CREATE TABLE with each column's name, type and constraints: CREATE TABLE users (id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY, email text NOT NULL UNIQUE, created_at timestamptz NOT NULL DEFAULT now()); The primary key identifies each row, NOT NULL makes a column required and UNIQUE forbids duplicates.",
          },
          {
            question:
              "How do you link two tables with a foreign key?",
            answer:
              "Add a column that references the other table's primary key: CREATE TABLE orders (id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY, user_id integer NOT NULL REFERENCES users (id) ON DELETE CASCADE); Now the database rejects an order with a made-up user_id. ON DELETE decides what happens to the orders if the user is deleted.",
          },
          {
            question:
              "How do you change an existing table's structure?",
            answer:
              "With ALTER TABLE. Add a column: ALTER TABLE users ADD COLUMN bio text; Remove one: ALTER TABLE users DROP COLUMN bio; Rename one: ALTER TABLE users RENAME COLUMN name TO full_name; Add a constraint: ALTER TABLE users ADD CONSTRAINT age_positive CHECK (age > 0); To remove a whole table, use DROP TABLE.",
          },
          {
            question:
              "How do you create an index?",
            answer:
              "CREATE INDEX users_email_idx ON users (email); creates an index on a column. Remove it with DROP INDEX users_email_idx; Index columns you often filter, join or sort by, not every column, because each index slows down writes.",
          },
        ],
      },
      {
        slug: "joins-pagination-and-sql-in-a-backend",
        name: "Joins, Pagination and SQL in a Backend",
        description:
          "CRUD in SQL, the four join types, WHERE vs HAVING, pagination, N+1 queries, migrations, ORMs, connection pooling and database environments.",
        cards: [
          {
            question:
              "How do CRUD operations map to HTTP methods, SQL and MongoDB?",
            answer:
              "Create is POST in HTTP, INSERT in SQL and insertOne in MongoDB. Read is GET, SELECT and find. Update is PATCH (partial change) or PUT (full replacement), UPDATE in SQL and updateOne in MongoDB. Delete is DELETE, DELETE and deleteOne. Always include a WHERE clause on UPDATE and DELETE, or you change every row.",
          },
          {
            question:
              "What's the difference between INNER, LEFT, RIGHT and FULL JOIN?",
            answer:
              "INNER JOIN returns only rows that match on both sides, like users who have placed orders. LEFT JOIN keeps every row from the left table, with NULLs where there's no match, so users with no orders still appear. RIGHT JOIN is the mirror image, and FULL JOIN keeps all rows from both tables.",
          },
          {
            question:
              "How would you find all users who have never placed an order?",
            answer:
              "Use a LEFT JOIN and keep the rows where the right side found no match: SELECT u.id, u.name FROM users u LEFT JOIN orders o ON o.user_id = u.id WHERE o.id IS NULL; The LEFT JOIN keeps every user, and users without orders get NULL in the order columns. NOT EXISTS (SELECT 1 FROM orders o WHERE o.user_id = u.id) does the same job.",
          },
          {
            question:
              "What's the difference between WHERE and HAVING?",
            answer:
              "WHERE filters individual rows before grouping, and HAVING filters groups after GROUP BY. For example, SELECT user_id, COUNT(*) FROM orders WHERE status = 'paid' GROUP BY user_id HAVING COUNT(*) > 5 keeps paid orders, then users with more than five. You can't use an aggregate like COUNT in WHERE.",
          },
          {
            question:
              "How do you paginate results from a database?",
            answer:
              "The simplest way is LIMIT and OFFSET: page 3 with 10 per page is ORDER BY id LIMIT 10 OFFSET 20. It gets slow on deep pages. Keyset pagination is faster: ask for rows after the last one seen, WHERE id > $1 ORDER BY id LIMIT 10.",
          },
          {
            question:
              "What is the N+1 query problem, and how do you avoid it?",
            answer:
              "It's when you run one query for a list, then one more query per item to load related data, so 100 posts cause 101 queries. Each round trip adds latency. Fix it by loading the related data in one query with a JOIN, or with an ORM's eager loading.",
          },
          {
            question:
              "What is a database migration, and why use migrations instead of editing the schema by hand?",
            answer:
              "A migration is a versioned script that changes the schema, like adding a column, and it's kept in version control. Running them in order brings any database, from a teammate's laptop to production, to the same structure. Hand edits drift between environments and can't be reviewed.",
          },
          {
            question:
              "What is an ORM, and what are its trade-offs compared with writing SQL?",
            answer:
              "An ORM, like Prisma or Sequelize, maps tables to objects so you query with methods instead of SQL strings. It saves boilerplate and uses parameterized queries by default. The costs are hidden queries like N+1 and less control over complex queries, where raw SQL is clearer.",
          },
          {
            question:
              "How should a backend connect to its database, and why use a connection pool?",
            answer:
              "Read the connection string from an environment variable and connect once when the server starts. A connection pool keeps a set of open connections and lends them out, because opening a new connection per request is slow. In Node, pg has Pool.",
          },
          {
            question:
              "How do you set up databases for development and production?",
            answer:
              "Use a separate database and separate credentials for each environment, so a bug or a bad test never touches real data. Pick the connection string through environment variables: a git-ignored .env file locally, and the host's secret settings in production. Tests should use their own throwaway database. Run the same migrations in every environment.",
          },
          {
            question:
              "Why should database credentials live in environment variables, not in code?",
            answer:
              "Code is committed to version control and shared, so a password in it will leak and stay in the git history. Environment variables, loaded from a git-ignored .env file locally or from the host's secret settings in production, keep secrets out of the repository and let each environment use different credentials.",
          },
        ],
      },
      {
        slug: "postgresql-basics-data-types-and-constraints",
        name: "PostgreSQL Basics, Data Types and Constraints",
        description:
          "What Postgres is and why teams pick it, how it's organized, choosing column types, primary keys, constraints, foreign key actions, JSONB, soft deletes and timestamps.",
        cards: [
          {
            question:
              "What is PostgreSQL, and why is it a common choice for a Node.js backend?",
            answer:
              "PostgreSQL is an open-source relational database known for being reliable and fully ACID. It's free, every major host offers it as a managed service, and it supports extras like JSONB columns. From Node you use the pg library or an ORM like Prisma.",
          },
          {
            question:
              "Why might a team choose PostgreSQL over MySQL?",
            answer:
              "Both are solid, so either works for a typical web app. Postgres tends to win on richer data types like JSONB and arrays, and on powerful extensions. MySQL is simple and very widespread. In an interview, name the trade-off rather than claiming one is always better.",
          },
          {
            question:
              "In Postgres, what's the difference between a database, a schema and a table?",
            answer:
              "A Postgres server holds several databases, and a connection points at one of them. Inside a database, schemas are namespaces that group tables, and every database starts with one called public. A table lives in a schema, so its full name is schema.table, like public.users.",
          },
          {
            question:
              "How would you explore an unfamiliar Postgres database?",
            answer:
              "Connect with psql (or a GUI like pgAdmin or DBeaver) using the connection string. In psql, \\l lists databases, \\c dbname connects to one, \\dt lists tables, \\d users shows a table's columns, indexes and foreign keys, and \\q quits. Then read the migration files, because they show how the schema got to its current state.",
          },
          {
            question:
              "Which column types would you choose for a typical users or orders table?",
            answer:
              "An identity integer or a uuid for the primary key, text for names and emails, boolean for flags, timestamptz for times like created_at, and numeric for money. Then add constraints like NOT NULL and UNIQUE so the database rejects bad data even if the API has a bug.",
          },
          {
            question:
              "What's the difference between text and varchar(n) in Postgres?",
            answer:
              "In Postgres they perform the same: varchar(n) is just text with a length check. Use text by default, and varchar(n) or a CHECK (char_length(name) <= 60) when there's a real business limit. Avoid char(n), which pads values with spaces.",
          },
          {
            question:
              "Why should you use timestamptz instead of timestamp?",
            answer:
              "timestamptz stores an exact moment in time: Postgres converts it to UTC and back to the session's time zone when you read it. Plain timestamp stores a clock time with no zone, so 9:00 means nothing on its own, and you get bugs once servers, users or daylight saving differ. Use timestamptz for created_at and anything that happened at a moment.",
          },
          {
            question:
              "How should you store money in Postgres?",
            answer:
              "Use numeric with a fixed scale, like numeric(12, 2), or store integer cents. Both are exact. Never use real or double precision, because floating-point can't represent values like 0.1 exactly, so totals drift by fractions of a cent. One gotcha in Node: pg returns numeric as a string, so convert it deliberately.",
          },
          {
            question:
              "What's the difference between SERIAL, an identity column and a UUID for a primary key?",
            answer:
              "SERIAL is an older Postgres shorthand for an auto-incrementing integer. The modern, standard way is an identity column: id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY. Both give small, fast keys, but they're guessable in URLs (/users/42). A uuid is unguessable and can be generated anywhere, at the cost of bigger indexes.",
          },
          {
            question:
              "What constraints can you put on Postgres columns, and why enforce rules in the database as well as the API?",
            answer:
              "NOT NULL requires a value, UNIQUE forbids duplicates, CHECK enforces a condition like CHECK (price >= 0), DEFAULT fills a value, PRIMARY KEY is unique and not null, and FOREIGN KEY points at a real row in another table. API validation can be bypassed by a bug or a script, so constraints keep the data valid no matter what writes it.",
          },
          {
            question:
              "What do ON DELETE CASCADE, SET NULL and RESTRICT do on a foreign key?",
            answer:
              "They decide what happens to child rows when the parent is deleted. CASCADE deletes the children too, like deleting a set deletes its cards. SET NULL keeps them but clears the reference. RESTRICT refuses the delete while children exist.",
          },
          {
            question:
              "What's the difference between JSON and JSONB, and when would you use a JSONB column?",
            answer:
              "json stores the text exactly as given, while jsonb stores a parsed binary form that is much faster to query and can be indexed. Use jsonb by default. It fits data whose shape varies, like user preferences or webhook payloads. Don't use it to avoid designing tables: fields you filter, join or enforce rules on belong in regular columns.",
          },
          {
            question:
              "How would you restrict a Postgres column to a fixed set of values?",
            answer:
              "The simplest way is a CHECK constraint, like CHECK (status IN ('draft', 'published')). An ENUM type also works, but removing a value later is awkward. A lookup table with a foreign key is the most flexible when values need extra data.",
          },
          {
            question:
              "Why does Postgres say column \"userid\" does not exist when you created a column called userId?",
            answer:
              "Postgres folds unquoted names to lowercase, so userId becomes userid. If the column was created with quotes (\"userId\"), it keeps its capital and you must quote it every time. The convention is lowercase snake_case (user_id, created_at), never quoted, then map to camelCase in JavaScript.",
          },
          {
            question:
              "How do you make emails unique regardless of letter case?",
            answer:
              "A plain UNIQUE constraint treats Ana@x.com and ana@x.com as different values. Create a unique index on the lowercased value: CREATE UNIQUE INDEX users_email_lower_idx ON users (lower(email)), and query with WHERE lower(email) = lower($1). Another option is the citext type, which is case-insensitive text.",
          },
          {
            question:
              "What's the difference between DELETE, TRUNCATE and DROP?",
            answer:
              "DELETE removes the rows that match a WHERE clause; without WHERE it empties the table. TRUNCATE removes every row at once, which is much faster on big tables, and is common for resetting a test database. DROP TABLE removes the table itself, structure and all.",
          },
          {
            question:
              "How would you implement a soft delete in PostgreSQL?",
            answer:
              "Add a nullable deleted_at column, and \"delete\" with UPDATE ... SET deleted_at = now() instead of DELETE. Every normal query then filters WHERE deleted_at IS NULL, which is easy to forget.",
          },
          {
            question:
              "How do you keep created_at and updated_at correct in Postgres?",
            answer:
              "created_at is easy: created_at timestamptz NOT NULL DEFAULT now(). Postgres has no automatic on-update column, so for updated_at either set it in every UPDATE (SET name = $1, updated_at = now()), or add a trigger that sets it before each update so it can't be forgotten.",
          },
        ],
      },
      {
        slug: "using-postgresql-from-nodejs",
        name: "Using PostgreSQL from Node.js",
        description:
          "Querying Postgres with node-postgres: transactions, RETURNING, upserts, constraint errors, safe dynamic queries, type conversions, bulk inserts, hosted connections and tests.",
        cards: [
          {
            question:
              "How do you run a query against PostgreSQL from Node.js with the pg library?",
            answer:
              "Create one Pool at startup: const pool = new Pool({ connectionString: process.env.DATABASE_URL }). Then run const { rows } = await pool.query('SELECT id, name FROM users WHERE id = $1', [id]). Values go in the array, never into the SQL string.",
          },
          {
            question:
              "How do you run a transaction with node-postgres?",
            answer:
              "Check out one client from the pool, because a transaction must stay on one connection: const client = await pool.connect(). Then try { await client.query('BEGIN'); ...queries on client...; await client.query('COMMIT') } catch (err) { await client.query('ROLLBACK'); throw err } finally { client.release() }. Always release the client, or the pool runs out.",
          },
          {
            question:
              "What does RETURNING do, and why is it useful in an API?",
            answer:
              "RETURNING makes INSERT, UPDATE or DELETE send back the affected rows, so you don't need a second SELECT. INSERT INTO cards (question, answer) VALUES ($1, $2) RETURNING * gives you the new row with its generated id. For an UPDATE, an empty result means no row matched, so return 404.",
          },
          {
            question:
              "What is an upsert, and how do you write one in Postgres?",
            answer:
              "An upsert inserts a row, or updates it if it already exists, in one statement: INSERT INTO progress (user_id, card_id, box) VALUES ($1, $2, $3) ON CONFLICT (user_id, card_id) DO UPDATE SET box = EXCLUDED.box. EXCLUDED is the row you tried to insert. ON CONFLICT DO NOTHING skips duplicates instead.",
          },
          {
            question:
              "How should your API respond when an INSERT violates a unique constraint?",
            answer:
              "Let the database enforce it, then catch the error. In node-postgres, err.code === '23505' means a unique violation, so return 409 Conflict with a message like \"That email is already registered\". Never send the raw database error to the client.",
          },
          {
            question:
              "What can't you pass as a $1 parameter, and how do you handle a dynamic ORDER BY safely?",
            answer:
              "Parameters only stand in for values, not column names or sort direction, so ORDER BY $1 doesn't work. Use an allowlist instead: const sortColumns = { name: 'name', newest: 'created_at' }, and build the SQL from sortColumns[req.query.sort] ?? 'created_at'. Never concatenate user input.",
          },
          {
            question:
              "What type surprises can you hit when reading Postgres results in Node?",
            answer:
              "The main catch is that bigint and numeric come back as strings, because JavaScript numbers can't hold every value exactly. COUNT(*) returns bigint, so a count arrives as '42'. Cast in SQL (COUNT(*)::int) or convert with Number(). Also, timestamptz becomes a JavaScript Date, and json and jsonb arrive already parsed.",
          },
          {
            question:
              "How do you map snake_case columns to camelCase in JavaScript?",
            answer:
              "The simplest fix is aliasing in SQL: SELECT created_at AS \"createdAt\"; the quotes keep the capital letter. Another option is a small function that maps every row, or an ORM that does it for you. Pick one and use it consistently.",
          },
          {
            question:
              "How do you query with a list of ids using node-postgres?",
            answer:
              "Pass a JavaScript array as one parameter and use ANY: SELECT * FROM cards WHERE id = ANY($1::int[]), with [ids]. This is simpler and safer than building IN ($1, $2, $3) with one placeholder per id, and the query text stays the same whatever the list length. It's also how you avoid N+1 queries: fetch all related rows in one query.",
          },
          {
            question:
              "How would you insert many rows efficiently?",
            answer:
              "Avoid looping over single INSERTs, which costs one round trip per row. Send one statement instead: a multi-row VALUES list, VALUES ($1, $2), ($3, $4), or arrays with unnest: INSERT INTO cards (question, answer) SELECT * FROM unnest($1::text[], $2::text[]), one array per column. Wrap it in a transaction so a failure leaves nothing half-inserted.",
          },
          {
            question:
              "How should you structure database code in an Express app?",
            answer:
              "Put the pool in one module, like db.js, so the whole app shares it. Keep SQL in a data-access layer with functions like getSetBySlug(slug), instead of writing SQL inside route handlers. Routes handle HTTP and call those functions.",
          },
          {
            question:
              "What's in a Postgres connection string, and why do hosted databases need SSL?",
            answer:
              "A connection string looks like postgresql://user:password@host:5432/dbname?sslmode=require: user and password, host and port (5432 is the default), the database name, and options. Keep it in an environment variable like DATABASE_URL, never in code. Hosted databases are reached over the internet, so they require SSL/TLS to encrypt the connection.",
          },
          {
            question:
              "Why might you get \"too many connections\" errors from a hosted Postgres, and how do you fix it?",
            answer:
              "Postgres caps connections, and small hosted plans have low limits. Each app instance has its own pool, so many instances or serverless functions add up fast, and clients that are never released make it worse. Fix it with one pool per process, always releasing clients, and a pooled connection string.",
          },
          {
            question:
              "How do you handle pool errors and close the pool when the server shuts down?",
            answer:
              "Add pool.on('error', handler) to log errors from idle clients, like the database restarting; without a listener, that error can crash the Node process. On shutdown, stop accepting requests, let in-flight ones finish, then await pool.end() to close every connection cleanly. In tests, call pool.end() in an afterAll hook so the test runner can exit.",
          },
          {
            question:
              "How do you avoid a race condition when two requests update the same row at once?",
            answer:
              "Make the update atomic in the database instead of reading, changing in JavaScript, then writing back: UPDATE products SET stock = stock - 1 WHERE id = $1 AND stock > 0 RETURNING stock. If no row comes back, it was sold out. For read-then-write logic, use a transaction with SELECT ... FOR UPDATE.",
          },
          {
            question:
              "How would you set up a Postgres database for API tests?",
            answer:
              "Use a separate test database, chosen by an environment variable, so tests never touch real data. Run your migrations on it first, and reset data between tests, for example with TRUNCATE ... RESTART IDENTITY CASCADE. Close the pool when the run finishes.",
          },
        ],
      },
      {
        slug: "postgresql-querying-and-performance",
        name: "PostgreSQL Querying and Performance",
        description:
          "Postgres query features (COALESCE, FILTER, CTEs, window functions, DISTINCT ON, JSONB, views), reading EXPLAIN, index types, text search, MVCC and backups.",
        cards: [
          {
            question:
              "What does COALESCE do, and when would you use it?",
            answer:
              "COALESCE returns the first argument that isn't NULL, so it's how you give NULLs a default. COALESCE(nickname, name) shows a nickname if there is one, otherwise the name. It's common after a LEFT JOIN or aggregate: SUM(amount) over no rows returns NULL, not 0, so use COALESCE(SUM(o.amount), 0).",
          },
          {
            question:
              "How do you count rows that match different conditions in one query?",
            answer:
              "Use FILTER: SELECT COUNT(*) AS total, COUNT(*) FILTER (WHERE status = 'published') AS published FROM sets. Each count only includes rows matching its condition, so one query gives every number. The portable version is SUM(CASE WHEN ... THEN 1 ELSE 0 END).",
          },
          {
            question:
              "What is a CTE (WITH clause), and when would you use one?",
            answer:
              "A common table expression names a subquery at the top of a query, so you can read a complex query step by step: WITH recent AS (SELECT * FROM orders WHERE created_at > now() - interval '30 days') SELECT user_id, COUNT(*) FROM recent GROUP BY user_id. Use it to break a long query into named steps or to reuse the same subquery twice.",
          },
          {
            question:
              "What is a window function, and how is it different from GROUP BY?",
            answer:
              "GROUP BY collapses rows into one row per group. A window function computes a value across related rows but keeps every row. For example, SELECT name, score, RANK() OVER (ORDER BY score DESC) FROM players ranks each player without losing any.",
          },
          {
            question:
              "How would you get the most recent order for each user in Postgres?",
            answer:
              "Use DISTINCT ON: SELECT DISTINCT ON (user_id) * FROM orders ORDER BY user_id, created_at DESC. It keeps the first row for each user_id, and the ORDER BY decides which row that is. The portable version uses ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY created_at DESC) and keeps row number 1.",
          },
          {
            question:
              "How do you query data inside a JSONB column?",
            answer:
              "-> returns a JSON value and ->> returns text: settings ->> 'theme' gives 'dark', and settings -> 'notifications' ->> 'email' goes one level deeper. Cast when needed, like (data ->> 'age')::int > 30. The @> operator checks whether the JSON contains a fragment: WHERE tags @> '[\"sql\"]'. A GIN index speeds this up on large tables.",
          },
          {
            question:
              "What's the difference between a view and a materialized view?",
            answer:
              "A view is a saved query. It stores no data, so it always runs fresh against the tables. A materialized view stores the result like a table, so reading it is fast, but it's only as fresh as the last REFRESH MATERIALIZED VIEW.",
          },
          {
            question:
              "How do you find out why a Postgres query is slow?",
            answer:
              "Run EXPLAIN ANALYZE before the query. It shows the plan Postgres chose, with real times and row counts. Look for a Seq Scan (reading the whole table) on a big table where you expected an Index Scan. It really runs the query, so wrap an UPDATE or DELETE in BEGIN ... ROLLBACK.",
          },
          {
            question:
              "Which index types does Postgres offer, and when would you use each?",
            answer:
              "B-tree is the default and covers most cases: equality, ranges and sorting. GIN is for values with many items, like JSONB, arrays and full-text search. GiST is for geometric and range data, and BRIN is a tiny index for huge tables ordered by something like a timestamp. Hash handles only equality and is rarely needed.",
          },
          {
            question:
              "What are partial and expression indexes in Postgres?",
            answer:
              "A partial index covers only rows matching a WHERE clause: CREATE INDEX ON orders (created_at) WHERE status = 'pending' stays small. An expression index indexes a computed value: CREATE INDEX ON users (lower(email)). The query has to match the condition or expression, or the index is ignored.",
          },
          {
            question:
              "Why is WHERE name ILIKE '%term%' slow, and what are the alternatives?",
            answer:
              "With a wildcard at the start, a normal index can't help, because it's sorted from the first character, so Postgres scans every row. For substring search, use the pg_trgm extension with a GIN index. For searching words in longer text, use full-text search.",
          },
          {
            question:
              "How do you add an index to a large production table without blocking writes?",
            answer:
              "A plain CREATE INDEX blocks inserts, updates and deletes on the table until it finishes, which can mean minutes of failed requests on a big table. CREATE INDEX CONCURRENTLY builds the index while writes continue. It takes longer and can't run inside a transaction. On small tables, a normal CREATE INDEX is fine.",
          },
          {
            question:
              "How does Postgres let reads and writes happen at the same time?",
            answer:
              "Through MVCC (multi-version concurrency control). An UPDATE doesn't overwrite a row in place: it writes a new version and marks the old one as expired. Each transaction reads from a consistent snapshot, so readers don't block writers and writers don't block readers. Old row versions are cleaned up later by VACUUM, which runs automatically.",
          },
          {
            question:
              "How would you back up and restore a Postgres database?",
            answer:
              "pg_dump exports a database to a file, and pg_restore or psql loads it back. Managed providers like Neon and RDS take automatic backups and offer point-in-time recovery. Test restoring regularly, because a backup you've never restored isn't reliable.",
          },
        ],
      },
    ],
  },
  {
    slug: "swe-fundamentals-2",
    name: "SWE Fundamentals",
    description:
      "Language-agnostic interview prep: memory, typing and errors, OOP and design principles, debugging, everyday engineering practice, and behavioral questions for junior engineers.",
    sets: [
      {
        slug: "programming-concepts-and-oop",
        name: "Programming Concepts and OOP",
        description:
          "Language-agnostic fundamentals: memory, typing, errors and concurrency, then object-oriented design: the four pillars, abstract classes vs interfaces, dependency injection and OOP vs FP.",
        cards: [
          {
            question:
              "What's the difference between stack and heap memory?",
            answer:
              "The stack holds function calls and local variables. It's fast and cleaned up automatically, but small, so very deep recursion causes a stack overflow. The heap holds objects that need to live longer. It's bigger and slower, and a garbage collector frees it.",
          },
          {
            question:
              "What's the difference between compiled and interpreted languages?",
            answer:
              "A compiled language is translated to machine code ahead of time, so it runs fast, like C, Go and Rust. An interpreter runs the code as the program goes, which is more flexible but usually slower. Most modern languages mix both, like JavaScript engines compiling code while it runs.",
          },
          {
            question:
              "What's the difference between static and dynamic typing, and what are the trade-offs?",
            answer:
              "In a statically typed language (Java, TypeScript) types are checked before the program runs, so many bugs are caught early, but you write more annotations. In a dynamically typed one (JavaScript, Python) types are checked at runtime, so it's quicker to write but type mistakes show up later.",
          },
          {
            question:
              "How does garbage collection work at a high level?",
            answer:
              "Garbage collection automatically frees memory the program can no longer reach. The collector follows references from things like global variables and the call stack, and frees whatever it can't reach. Reachability counts, not whether you still need the data.",
          },
          {
            question:
              "Can a memory leak happen in a garbage-collected language?",
            answer:
              "Yes. The garbage collector only frees memory you can no longer reach, so data you still reference stays alive and memory keeps growing. Common causes are event listeners never removed, timers never cleared, and caches that only grow.",
          },
          {
            question:
              "What is variable scope, and why are global variables discouraged?",
            answer:
              "Scope defines where a variable can be accessed, like inside a block, a function or the whole program. Globals are discouraged because any code can change them, so bugs are hard to trace, and they make tests share state. Keep variables in the narrowest scope that works.",
          },
          {
            question:
              "Why are null values a common source of bugs, and how do you defend against them?",
            answer:
              "Using a property or method on null or undefined crashes at runtime, like a TypeError in JavaScript, and it's easy to forget a value might be missing. Defend with early-return guard clauses, default values and optional chaining (?.). In TypeScript, strictNullChecks forces you to handle it.",
          },
          {
            question:
              "How does exception handling work, and what are good practices for try/catch?",
            answer:
              "try runs code that might fail, catch handles the error, and finally runs cleanup either way. Catch only errors you can handle, and never leave an empty catch. With async/await, put the await inside try/catch or the rejection goes unhandled.",
          },
          {
            question:
              "What's the difference between concurrency and parallelism?",
            answer:
              "Concurrency means handling several tasks that overlap by taking turns, like a single-threaded Node server switching between requests while it waits on I/O. Parallelism means actually running tasks at the same instant on multiple CPU cores.",
          },
          {
            question:
              "What is a race condition, and when might a junior engineer run into one?",
            answer:
              "A race condition is when the result depends on the timing or order of operations that overlap. A classic case: an older fetch response arrives last and overwrites the newer one. Fix it by cancelling stale requests, and on the server use transactions or unique constraints.",
          },
          {
            question:
              "What is the difference between a class and an object?",
            answer:
              "A class is a blueprint that defines the data and behavior a kind of thing has. An object is an instance created from it, with its own values. For example, User is a class, and new User('Ana') creates an object.",
          },
          {
            question:
              "What are the four pillars of object-oriented programming?",
            answer:
              "Encapsulation bundles data with its methods and hides the internals. Abstraction exposes only what a caller needs. Inheritance lets a class reuse a parent's behavior. Polymorphism lets different types respond to the same call in their own way, like shape.area() working for a Circle or a Square.",
          },
          {
            question:
              "What is encapsulation, and what problem does it solve?",
            answer:
              "Encapsulation keeps an object's data private and exposes a small controlled interface. If balance can only change through deposit() and withdraw(), those methods can reject invalid amounts. It also lets you change the internals later without breaking callers.",
          },
          {
            question:
              "What's the difference between an abstract class and an interface?",
            answer:
              "An abstract class can hold shared code and abstract methods that subclasses implement, and a class can extend only one. An interface is only a contract of method signatures, and a class can implement many. Use an abstract class for related types, an interface for a shared capability.",
          },
          {
            question:
              "What is dependency injection, and why is it useful?",
            answer:
              "Dependency injection means passing a component's dependencies in from outside instead of creating them inside. For example, an OrderService takes a db in its constructor instead of calling new Database(). That makes it easy to test with a fake db and easy to swap.",
          },
          {
            question:
              "What are the key differences between object-oriented and functional programming?",
            answer:
              "OOP organizes code around objects that combine data and behavior and change their own state. FP uses pure functions and immutable data, composing small functions. A pure function gives the same output for the same input with no side effects, so it's easy to test. Most real code mixes both.",
          },
        ],
      },
      {
        slug: "debugging-and-engineering-practice",
        name: "Debugging and Engineering Practice",
        description:
          "How to debug systematically, from unfamiliar errors to production-only bugs and slow code, plus everyday engineering practice: naming, code reviews, build vs buy, and joining a codebase.",
        cards: [
          {
            question:
              "What is a stack trace, and how do you read one?",
            answer:
              "A stack trace lists the function calls that were active when an error happened, with file names and line numbers. Read the error message first, then find the first line in your own code, because that's usually where to start.",
          },
          {
            question:
              "Your code throws an error you have never seen before. What's your process?",
            answer:
              "I read the full message and stack trace and find the first line in my own code. Then I reproduce it reliably and use a debugger or logs to see where reality differs from my assumptions. If I'm still stuck, I search the exact error message and the docs.",
          },
          {
            question:
              "When is a debugger more effective than print statements, and when are prints fine?",
            answer:
              "A debugger is better when you need to step through logic, inspect many variables or see the call stack. Print statements are fine for quick checks and for timing issues where pausing would change the behavior. In production, logs are often all you have.",
          },
          {
            question:
              "The code worked yesterday and is broken today. How do you find which change broke it?",
            answer:
              "I start with what changed: git log and git diff, plus dependency updates, config or new data. If it isn't obvious, I use git bisect: I mark a bad and a known good commit, and Git tests the middle one each time until it finds the first bad commit.",
          },
          {
            question:
              "A user reports a bug you cannot reproduce. What are your next steps?",
            answer:
              "I ask for exact steps, browser or device, account and screenshots. Then I check logs and error tracking to see what failed. I try matching their environment and data. If I still can't reproduce it, I add logging and ask them to tell me if it happens again.",
          },
          {
            question:
              "How do you debug a problem that reproduces in production but not on your machine?",
            answer:
              "I compare the environments: configuration, versions, data and traffic. I check production logs and recent deployments to see when it started. Then I try to reproduce it locally with production-like config, without exposing real user data, and I never debug by changing the live server.",
          },
          {
            question:
              "Your code works locally but fails in CI. How do you investigate?",
            answer:
              "I read the CI log for the first real error, not the last line. Then I compare environments: Node or package versions, missing environment variables, and file names that differ only by case, since Linux is case sensitive. I try to match CI locally with a clean install.",
          },
          {
            question:
              "A function in your service is slow. How do you find out why before optimizing?",
            answer:
              "I measure first instead of guessing, using timing, logs or a profiler. The usual culprits are database queries (missing indexes, N+1 queries), then calls to other services. I fix the biggest cost, then measure again to confirm it helped.",
          },
          {
            question:
              "Why does naming matter, and how do you pick good names?",
            answer:
              "Names communicate intent, so good names make code explain itself. Use nouns for variables, verbs for functions and is or has prefixes for booleans, like isActive. Avoid vague names like data or temp, and follow the codebase's conventions.",
          },
          {
            question:
              "How do you decide between using a third-party library and writing it yourself?",
            answer:
              "I use a library for complex, well-solved problems like dates, authentication and cryptography, after checking it's maintained and fits my needs. I write it myself when the need is trivial, because every dependency adds upgrade work and security risk.",
          },
          {
            question:
              "What do you check before pushing code for review?",
            answer:
              "I test the change manually and run the tests, linter and type checks. I read my own diff as if I were the reviewer and remove debug logs and secrets. Then I write a clear pull request description of what changed, why and how to test it.",
          },
          {
            question:
              "What do you look for when reviewing someone else's pull request?",
            answer:
              "First, does it work and meet the requirements. Then, is it readable and consistent with the codebase, and does it have tests. When I comment, I'm specific and kind, and I separate must-fix issues from nitpicks so the author knows what blocks the merge.",
          },
          {
            question:
              "You join a large, unfamiliar codebase and need to add a feature. How do you approach it?",
            answer:
              "I read the README, get the project running and run the tests. Then I trace a similar existing feature from start to finish to see how the pieces fit, and follow the existing conventions. I start with a small change and ask specific questions after trying myself.",
          },
          {
            question:
              "What is technical debt, and how do you decide when to pay it down?",
            answer:
              "Technical debt is the future cost of a shortcut taken to ship quickly. Like financial debt, it charges interest: every change gets slower and riskier. I pay it down when it keeps slowing the team or causing bugs, in small steps alongside feature work.",
          },
        ],
      },
      {
        slug: "behavioral-and-teamwork",
        name: "Behavioral and Teamwork",
        description:
          "Model answers to common behavioral questions for junior engineers: unclear requirements, feedback, asking for help, prioritizing, learning new tech, disagreements, communication and mistakes.",
        cards: [
          {
            question:
              "How do you approach learning a technology you have never used?",
            answer:
              "I start with the official docs and a short tutorial for the core ideas. Then I build a small project, because I learn most by hitting real problems. When I'm stuck, I search first and then ask a specific question.",
          },
          {
            question:
              "You have been stuck on a task for several hours. When and how do you ask for help?",
            answer:
              "I'd ask sooner than several hours. I try on my own for 30 to 60 minutes: reproduce it, read the error, search the docs. Then I ask a teammate and come prepared with what I expected, what happened and what I've tried.",
          },
          {
            question:
              "How do you react when a code review points out serious problems in your work?",
            answer:
              "I assume good intent and focus on the code, not on me. I read every comment fully, ask questions if something is unclear, and fix what's valid. If I disagree, I explain my reasoning politely. Then I note the lesson and thank the reviewer.",
          },
          {
            question:
              "You receive a task with unclear requirements. What do you do before writing code?",
            answer:
              "I ask clarifying questions: who is it for, what does done look like, and what are the edge cases. Then I write down my understanding and agree on it. If answers are slow, I build the clear part and flag the open questions instead of guessing.",
          },
          {
            question:
              "How do you prioritize when several tasks all seem urgent?",
            answer:
              "I clarify the impact and deadline of each task and ask my manager which matters most, instead of deciding alone. I keep the tasks written down and work on one at a time. If something will slip, I tell people early with a new estimate.",
          },
          {
            question:
              "How do you explain a technical problem to a non-technical person?",
            answer:
              "I start with the impact in their terms: what's affected and what it means for the business. I avoid jargon, use a simple analogy and keep it short. I say what we're doing and when they'll get an update, then check they understood.",
          },
          {
            question:
              "You disagree with a teammate's technical approach. What do you do?",
            answer:
              "I listen first to understand their reasoning. Then I explain my view with evidence, like trade-offs or a quick prototype, and keep it about the problem, not the person. If we still disagree, we involve the tech lead, and once decided I commit to it.",
          },
          {
            question:
              "Tell me about a mistake or bug you shipped and what you did about it.",
            answer:
              "Pick a real, small mistake and tell it in four steps: what happened, how you found it, how you fixed it, and what you changed so it won't repeat. For example: I broke the signup form by not testing an empty field, told my team right away, rolled it back, and added a regression test. Show you own mistakes and learn from them.",
          },
        ],
      },
    ],
  },
  {
    slug: "swe-vocabulary",
    name: "SWE Vocabulary",
    description:
      "Quick plain-English definitions of common software engineering terms, for \"explain X to me\" questions from recruiters and interviewers: tools, code design ideas, and how teams plan work.",
    sets: [
      {
        slug: "core-programming-terms",
        name: "Core Programming and Tooling Terms",
        description:
          "Plain-English definitions of everyday developer terms: tools, frameworks, data, caching and the code design ideas behind clean, maintainable code.",
        cards: [
          {
            question:
              "What does syntax mean in programming?",
            answer:
              "Syntax is the set of rules for how code must be written in a language, like where brackets, semicolons and keywords go. Break the rules and the program won't run, usually with a syntax error. Syntax is different from logic: code can have perfect syntax and still do the wrong thing.",
          },
          {
            question:
              "What is a CLI, and how is it different from a GUI?",
            answer:
              "A command line interface lets you control the computer by typing commands instead of clicking. The terminal is the window where you type them. Developers use it to run scripts, install packages, use Git and start servers, because commands are fast and easy to automate.",
          },
          {
            question:
              "What's the difference between a code editor and an IDE?",
            answer:
              "An editor is a lightweight tool for writing code with features like syntax highlighting. An IDE bundles more into one place: debugger, build tools, refactoring and often a terminal and version control. VS Code is technically an editor, but with extensions it works much like an IDE.",
          },
          {
            question:
              "In plain terms, what is version control, and why do teams use Git?",
            answer:
              "Version control records every change to your code, so you can see who changed what, compare versions and go back if something breaks. Git is the most common tool. It keeps snapshots of the project, and every developer has the full history locally, which makes branching and teamwork easy.",
          },
          {
            question:
              "In plain terms, what is a database?",
            answer:
              "A database is an organized place to store data so it lasts after the program stops and can be searched quickly. Relational (SQL) databases store data in tables with relationships, like PostgreSQL. Non-relational (NoSQL) databases use other shapes, like documents in MongoDB. A user account list is a typical example.",
          },
          {
            question:
              "What's the difference between a framework and a library?",
            answer:
              "The difference is who is in control. You call a library when you need it, like a utility for dates. A framework calls your code and sets the structure you fill in, called inversion of control. Express and Angular are frameworks. React calls itself a library, though it's often used like a framework.",
          },
          {
            question:
              "What is a domain name, and how does it relate to a website?",
            answer:
              "A domain name is the readable address of a site, like example.com, which you register and renew with a registrar. It points through DNS to the server's IP address where the site is hosted. A domain is not hosting: you can change where the site is hosted without changing the domain.",
          },
          {
            question:
              "In plain terms, what is a cache, and what are some examples?",
            answer:
              "A cache keeps a copy of data in a faster or closer place, so the system can skip repeating slow work. Examples: the browser caching images, a CDN caching files near users, a server holding query results in memory or Redis. The trade-off is that cached data can go stale and needs a way to refresh.",
          },
          {
            question:
              "What is an algorithm, and how do we compare them?",
            answer:
              "An algorithm is a step-by-step procedure for solving a problem, like searching a list, sorting it or finding duplicates. Two algorithms can give the same answer but differ in speed and memory use. We compare them with Big O notation, which describes how the work grows as the input grows.",
          },
          {
            question:
              "What is a data structure, and why does the choice matter?",
            answer:
              "A data structure is a way of organizing data in memory, like an array, hash map, set, stack, queue or tree. The choice affects speed. Looking up a value in a hash map is fast, while searching an unsorted array means checking items one by one. Pick the one that fits how you use the data.",
          },
          {
            question:
              "What is separation of concerns?",
            answer:
              "It means each part of the code does one job and doesn't mix responsibilities. For example, keep UI code separate from data fetching, and routes separate from business logic. This makes code easier to test, change and reuse, because a change in one place doesn't break unrelated parts.",
          },
          {
            question:
              "What does modular code mean, and why is it good?",
            answer:
              "Modular code is split into small, self-contained pieces, like functions, modules or components, each with clear inputs and outputs. It is easier to read, test and reuse than one giant file. If a bug appears, you know which small piece to check, and you can swap a piece without rewriting everything.",
          },
          {
            question:
              "What does DRY mean, and when can it go too far?",
            answer:
              "DRY stands for Don't Repeat Yourself: when the same logic appears in several places, pull it into one function or module, so a fix only happens once. It goes too far when you merge code that only looks alike but changes for different reasons. A little duplication can beat a confusing shared abstraction.",
          },
          {
            question:
              "What is an edge case, and how do you find them?",
            answer:
              "An edge case is an unusual input or situation at the limits of what your code expects, like an empty list, a null value, zero, a very long string or two users acting at once. Find them by asking what could be missing, empty, huge or invalid, then test those cases on purpose.",
          },
          {
            question:
              "What does scalability mean?",
            answer:
              "Scalability is how well a system keeps working as load grows, such as more users or more data. You can scale up by using a bigger machine or scale out by adding more machines. Good scalable design avoids a single bottleneck, like one server or one slow database query, that everything depends on.",
          },
        ],
      },
      {
        slug: "team-process-and-agile",
        name: "Team Process and Agile",
        description:
          "How software teams plan and deliver work: Agile, Scrum, sprints, tickets, backlogs, user stories, requirements, stakeholders and MVPs, explained in plain English.",
        cards: [
          {
            question:
              "What is a stakeholder?",
            answer:
              "A stakeholder is anyone with an interest in or influence over the project, like users, customers, managers, clients or other teams. They matter because they shape the requirements and judge success. A developer often talks to them to confirm what is actually needed before building it.",
          },
          {
            question:
              "In plain terms, what is Agile?",
            answer:
              "Agile is an approach where a team builds software in short cycles, ships small working pieces, collects feedback and adapts as requirements change. The alternative is planning everything up front and delivering at the end. It works well because needs usually change, and early feedback catches wrong assumptions cheaply.",
          },
          {
            question:
              "What is Scrum, and how is it different from Agile?",
            answer:
              "Agile is a mindset and set of values. Scrum is one specific framework for practicing it. A small team works in fixed-length sprints with three roles, product owner, scrum master and developers, and regular meetings: sprint planning, daily standup, sprint review and retrospective.",
          },
          {
            question:
              "What is a sprint?",
            answer:
              "A sprint is a fixed time-box, usually one to four weeks with two being common, in which the team commits to a set of work and aims to finish something working. The fixed length gives the team a steady rhythm. Sprints are a Scrum practice, not something every Agile team uses.",
          },
          {
            question:
              "What is a ticket, and what does a good one include?",
            answer:
              "A ticket is a tracked unit of work in a tool like Jira or GitHub Issues. A good one has a clear title, a description, acceptance criteria that say when it's done, an assignee and a status. Bug reports are tickets too. Clear tickets let anyone pick up the work without guessing.",
          },
          {
            question:
              "What is a backlog?",
            answer:
              "A backlog is a prioritized list of work that isn't done yet: features, bugs and improvements. The most important items sit at the top. Teams refine it regularly and pull items from the top into the next sprint, so everyone knows what comes next and why.",
          },
          {
            question:
              "What is a user story?",
            answer:
              "A user story describes a feature from the user's point of view: As a type of user, I want a goal so that I get a benefit. For example, as a shopper, I want to save items so that I can buy them later. It keeps the team focused on value rather than implementation details.",
          },
          {
            question:
              "What are requirements, and how do you gather them?",
            answer:
              "Requirements are what users and the business need the software to do. Functional ones say what it does, and non-functional ones cover things like performance, security and accessibility. You gather them by talking to stakeholders, asking questions, clearing up unclear points and writing it down so developers can build and test against it.",
          },
          {
            question:
              "What happens to a feature request?",
            answer:
              "A feature request is a suggestion for new functionality or an improvement, usually from users or stakeholders. It isn't built automatically. The team adds it to the backlog, evaluates how valuable and costly it is, and prioritizes it against other work. Some requests are declined or postponed.",
          },
          {
            question:
              "What is an MVP, and why build one?",
            answer:
              "A Minimum Viable Product is the smallest version of a product that gives real users real value. You release it to test whether the idea works and to collect feedback before investing in more features. It reduces the risk of spending months building something nobody wants.",
          },
        ],
      },
    ],
  },
  {
    slug: "typescript",
    name: "TypeScript",
    description:
      "TypeScript for junior full-stack JavaScript interviews: types and inference, unions, narrowing, generics, utility types, validating outside data, and using TypeScript in React, Node and Express.",
    sets: [
      {
        slug: "typescript-fundamentals-and-tooling",
        name: "TypeScript Fundamentals and Tooling",
        description:
          "What TypeScript is, what happens to types at runtime, how code gets checked and run, tsconfig and strict mode, declaration files, and the trade-offs of using it.",
        cards: [
          {
            question:
              "What is TypeScript, and why do many teams prefer it over plain JavaScript?",
            answer:
              "TypeScript is JavaScript with static types added, and it compiles down to plain JavaScript. The type checker catches mistakes like passing a string where a number is expected before the code runs. It also gives better editor autocomplete and makes refactoring in large codebases safer. The cost is a build step and some extra code to write types.",
          },
          {
            question:
              "Is TypeScript a different language from JavaScript?",
            answer:
              "It's a superset of JavaScript: it adds type syntax on top, and any JavaScript is valid TypeScript, though the checker may report errors in it. The runtime is still JavaScript, and compiling mostly just removes the types. So knowing JavaScript well, like closures, this and the event loop, matters as much as knowing the types.",
          },
          {
            question:
              "What happens to your types when TypeScript code runs?",
            answer:
              "Nothing, they're gone. Types are erased when the code is compiled, so the JavaScript that runs has no type checks. That's why data from an API, a form or JSON.parse isn't checked against your types at all.",
          },
          {
            question:
              "What's the difference between type checking and transpiling TypeScript?",
            answer:
              "Type checking finds errors. Transpiling turns .ts files into .js by removing the types. tsc does both, but tools like Vite, esbuild and tsx only strip the types without checking them, which is why they're fast. So a dev server can run code that has type errors. That's why projects also run tsc --noEmit in the build and in CI.",
          },
          {
            question:
              "How do you run TypeScript code in Node?",
            answer:
              "Compile with tsc to a dist folder and run node dist/index.js, the usual production setup. In development, a tool like tsx runs .ts files directly with no build step. Newer versions of Node can also run .ts files by stripping the types. The last two don't type-check, so you still run tsc for that.",
          },
          {
            question:
              "What is tsconfig.json, and which options matter most?",
            answer:
              "It's the config file that tells the compiler which files to include and how strictly to check them. The options to know: strict turns on the safety checks, target sets the JavaScript version to output, and module settings control how imports work.",
          },
          {
            question:
              "What does strict mode turn on, and why should you use it?",
            answer:
              "strict is one switch that turns on a family of safety checks. The big ones are strictNullChecks, which makes you handle null and undefined, and noImplicitAny, which errors when a type would silently become any. Start new projects with it on.",
          },
          {
            question:
              "What does strictNullChecks do, and why is it the most valuable strict option?",
            answer:
              "It makes null and undefined their own types, so a value that might be missing must be typed User | null, and you have to check it before use. Without it, you get the classic \"cannot read properties of undefined\" crash at runtime.",
          },
          {
            question:
              "What is structural typing in TypeScript?",
            answer:
              "TypeScript compares types by their shape, not their name. If an object has all the properties a type requires, it fits, even if it was never declared as that type and even if it has extra properties. This differs from Java or C#, where a class must explicitly declare the interface it implements. It's sometimes called static duck typing.",
          },
          {
            question:
              "What are .d.ts files and @types packages?",
            answer:
              "A .d.ts file contains only types, no code, and describes the shape of JavaScript code so TypeScript can check how you use it. Libraries without built-in types get them from community @types packages, like @types/express, installed as dev dependencies.",
          },
          {
            question:
              "What's the difference between type space and value space?",
            answer:
              "Types and interfaces exist only at compile time, so you can't log them or pass them to a function. Variables and functions exist at runtime. Classes are both. The error \"'User' only refers to a type, but is being used as a value\" means you mixed them up.",
          },
          {
            question:
              "What does import type do, and why do some projects require it?",
            answer:
              "import type { User } from \"./types\"; imports only the type, and it's removed when compiling, so nothing loads at runtime. Build tools that compile each file alone can't always tell types from values, so some projects require this marking.",
          },
          {
            question:
              "What changed in TypeScript 6 and TypeScript 7?",
            answer:
              "TypeScript 7 is the same language with the compiler rewritten in Go, so builds are much faster, often around 10 times, and the editor responds faster in big projects. Your code doesn't change. TypeScript 6 was the last version with the compiler written in TypeScript, and it mostly cleaned up old options and defaults.",
          },
          {
            question:
              "How would you add TypeScript to an existing JavaScript project?",
            answer:
              "Do it gradually. Install typescript and the @types packages, add a tsconfig with allowJs so .js and .ts files can live side by side, then rename files to .ts one at a time, starting with small utility files. Turn on strict early if you can, use unknown rather than any for things you can't type yet, and add a type-check step to CI.",
          },
          {
            question:
              "What are the downsides of TypeScript?",
            answer:
              "You need a build step and config, writing types takes time, and complex types can be hard to read. The biggest trap is false confidence: types are erased, so data from APIs can still be the wrong shape at runtime unless you validate it.",
          },
          {
            question:
              "How do you read a long TypeScript error message?",
            answer:
              "Start with the first line, which names the problem, usually \"Type A is not assignable to type B\", where A is what you have and B is what was expected. The last indented line usually names the exact property that doesn't match. Hover in your editor to see the inferred types.",
          },
          {
            question:
              "What does noUncheckedIndexedAccess do?",
            answer:
              "Normally arr[5] on a string[] is typed string, even though the index might be out of range. With noUncheckedIndexedAccess, index access returns string | undefined, so you have to check before using it. It catches off-by-one and missing-key bugs, but it isn't part of strict because it adds extra checks in places where you know the index is valid.",
          },
          {
            question:
              "How does TypeScript help even when you write plain JavaScript?",
            answer:
              "Editors like VS Code use TypeScript's language server for JavaScript files too, so you get autocomplete, go-to-definition and hover info in .js files. Adding // @ts-check at the top of a .js file turns on real type errors, and JSDoc comments like /** @param {string} name */ supply the types.",
          },
        ],
      },
      {
        slug: "inference-and-annotations",
        name: "Inference and Annotations",
        description:
          "How TypeScript works out types on its own, when to write annotations, widening and literal types, as const, satisfies, and why assertions are different from annotations.",
        cards: [
          {
            question:
              "What is type inference in TypeScript?",
            answer:
              "TypeScript works out types from your code without you writing them. let count = 0 is a number and const names = [\"a\", \"b\"] is a string[]. Hover over a variable to see what was inferred. Because of this, most code needs few annotations.",
          },
          {
            question:
              "What is a type annotation, and when should you write one?",
            answer:
              "An annotation is a type you write after a name: let name: string. Always annotate function parameters, because TypeScript can't guess what callers will pass. Also annotate variables that start empty, like let user: User | null = null.",
          },
          {
            question:
              "Should you annotate everything to make the code clearer?",
            answer:
              "No. Annotating what TypeScript already infers is noise, and it can make types worse: const status: string = \"idle\" throws away the precise literal type. A good rule is to annotate the boundaries: function parameters, exported functions and public objects like props and API responses. Let inference handle the inside of functions.",
          },
          {
            question:
              "Why does let x = \"hi\" infer string, but const x = \"hi\" infer the type \"hi\"?",
            answer:
              "A let variable can be reassigned, so TypeScript gives it the wider type string. A const can never change, so it keeps the exact literal type \"hi\". This matters when passing a value to something expecting a union like \"GET\" | \"POST\".",
          },
          {
            question:
              "Why are an object's property types widened even when the object is declared with const?",
            answer:
              "const only stops you reassigning the variable; the object's properties can still change. So const req = { method: \"GET\" } gives method the type string, not \"GET\", and passing req to something that expects \"GET\" | \"POST\" fails. You can fix it by annotating the object with its type, or by adding as const after the object.",
          },
          {
            question:
              "What does as const do?",
            answer:
              "It tells TypeScript to infer the narrowest, read-only type. const ROLES = [\"admin\", \"editor\"] as const is a readonly tuple of those exact strings, not string[]. You can then derive a union from it: type Role = (typeof ROLES)[number].",
          },
          {
            question:
              "What does satisfies do, and how is it different from an annotation?",
            answer:
              "satisfies checks that a value matches a type but keeps the more precise type TypeScript inferred, while an annotation replaces it with the type you wrote. So with satisfies Record<string, string>, TypeScript still knows exactly which keys exist and catches routes.hmoe.",
          },
          {
            question:
              "What's the difference between a type annotation and a type assertion?",
            answer:
              "An annotation asks TypeScript to check that a value really is a User. An assertion, {} as User, tells it to trust you and skip the check, so it compiles even with every property missing. Prefer annotations, and use as only when you truly know better.",
          },
          {
            question:
              "When should you annotate a function's return type?",
            answer:
              "It's optional, since return types are inferred. Annotating helps when you want the error at the function rather than in every caller: with function getUser(): Promise<User>, forgetting a field shows up inside getUser. It's good for exported functions, where the return type is a contract. For small internal helpers and callbacks, inference is fine.",
          },
          {
            question:
              "What type does an empty array get, and why does it cause errors?",
            answer:
              "It depends on where it appears. In places like useState([]) or an object property { items: [] }, it becomes never[], an array that can't hold anything, so pushing a string errors with \"not assignable to parameter of type 'never'\". The fix is to say what the array will hold: const items: string[] = [] or useState<string[]>([]).",
          },
          {
            question:
              "What is contextual typing?",
            answer:
              "TypeScript infers a function's parameter types from where it's used. In [1, 2, 3].map(n => n * 2), n is a number because map knows the array holds numbers. If you define the function separately, the context is lost and you need to annotate.",
          },
          {
            question:
              "What are the basic types in TypeScript, and why should you write string and not String?",
            answer:
              "The primitives match JavaScript's: string, number (no separate integer type), boolean, bigint, symbol, null and undefined. On top come arrays like string[], object types, unions, and special types like any, unknown, never and void. Always use lowercase string, not String: the capitalized names refer to wrapper objects you almost never want.",
          },
          {
            question:
              "How does TypeScript infer the return type of an async function?",
            answer:
              "An async function always returns a promise, so if the body returns a User, the inferred return type is Promise<User>. If you annotate it, the annotation must be a Promise type: async function getUser(): User is an error. Inside, you just return a User and TypeScript wraps it for you.",
          },
        ],
      },
      {
        slug: "unions-literal-types-and-enums",
        name: "Unions, Literal Types and Enums",
        description:
          "Union and literal types, discriminated unions for modeling state, exhaustiveness checks with never, enums and their alternatives, and deriving unions from constants.",
        cards: [
          {
            question:
              "What is a union type?",
            answer:
              "A union, written A | B, means a value can be any one of those types: let id: string | number. Because TypeScript doesn't know which one you have, you can only use what both share until you narrow it with a check like if (typeof id === \"string\"). Unions model values that vary, like a value that might be missing (User | undefined).",
          },
          {
            question:
              "What is a literal type?",
            answer:
              "A literal type is a single exact value used as a type: \"GET\", 404 or true. Combined into a union they describe a fixed set of allowed values: type Method = \"GET\" | \"POST\" | \"PUT\" | \"DELETE\". Then const m: Method = \"GTE\" is a compile error. They're the TypeScript way to model statuses, roles and button variants.",
          },
          {
            question:
              "Why use a union of string literals instead of just string?",
            answer:
              "string accepts anything, including typos like \"pendng\". A union like type Status = \"pending\" | \"shipped\" | \"delivered\" gives autocomplete and turns typos into compile errors. When you add a new status, the compiler points you to every place that needs updating.",
          },
          {
            question:
              "What is a discriminated union?",
            answer:
              "It's a union of object types that share one property with a different literal value in each, like kind: \"circle\" or kind: \"square\". Checking that property narrows the whole object, so inside if (shape.kind === \"circle\") TypeScript knows radius exists. It's used for API results and reducer actions.",
          },
          {
            question:
              "How would you type the loading, success and error states of a data fetch?",
            answer:
              "Use a discriminated union instead of separate isLoading, data and error variables: type State = { status: \"loading\" } | { status: \"success\"; data: User[] } | { status: \"error\"; message: string }. Impossible states, like loading and errored at once, can't be written, and data only exists after success.",
          },
          {
            question:
              "How do you make TypeScript check that a switch handles every case of a union?",
            answer:
              "Add an exhaustiveness check in the default branch: default: { const unreachable: never = shape; throw new Error(\"Unhandled case\"); }. If every member was handled, shape is never there and it compiles. If someone adds a new member and forgets a case, shape is that new type, which can't be assigned to never, so the build fails right at the switch.",
          },
          {
            question:
              "What are enums in TypeScript, and why do many teams avoid them?",
            answer:
              "An enum like enum Role { Admin = \"ADMIN\" } defines named constants, and unlike most TypeScript it generates real JavaScript code. Many teams avoid it and use a string literal union instead, or an as const object when they need the values at runtime.",
          },
          {
            question:
              "How do you get a union type from an array or object of constants?",
            answer:
              "Mark the data as const and derive the type from it, so the values and the type can't drift apart: const ROLES = [\"admin\", \"user\"] as const; type Role = (typeof ROLES)[number]; gives \"admin\" | \"user\", and ROLES still works for a dropdown.",
          },
          {
            question:
              "What's the difference between (string | number)[] and string[] | number[]?",
            answer:
              "(string | number)[] is one array that can mix both, like [\"a\", 1, \"b\"]. string[] | number[] is either an array of only strings or an array of only numbers, never mixed. The parentheses matter: string | number[] without them means a single string or an array of numbers.",
          },
          {
            question:
              "What are template literal types?",
            answer:
              "They build string types with backticks: type Side = \"top\" | \"bottom\"; type Pos = `${Side}-left` gives \"top-left\" | \"bottom-left\". You can also describe patterns like `on${string}`. They show up mostly in libraries, so at junior level it's enough to recognize them.",
          },
          {
            question:
              "How do null and undefined fit into union types?",
            answer:
              "With strictNullChecks, null and undefined are their own types, so a value that might be missing must say so: User | null or string | undefined. TypeScript then forces a check before you use it. Teams often use undefined for \"not set\" and null for \"deliberately empty\".",
          },
        ],
      },
      {
        slug: "any-unknown-never-and-void",
        name: "any, unknown, never and void",
        description:
          "The special types: why any is dangerous and how it spreads, unknown as the safe alternative, never and void, ts-expect-error, and the object, {} and Object types.",
        cards: [
          {
            question:
              "What is the any type, and why should you avoid it?",
            answer:
              "any switches off type checking for a value. You can call any method on it or read any property, and TypeScript won't complain, so mistakes like user.nmae only show up at runtime, and you lose autocomplete. It's like writing plain JavaScript in that spot, but with a type that looks safe to anyone reading it.",
          },
          {
            question:
              "How does any spread through a codebase?",
            answer:
              "Anything you get from an any is also any. If const data: any = await res.json(), then data.user.name and anything computed from it are also any, so checking is quietly off along a whole chain of code. That's why you stop it at the source: type the result as unknown, or validate it, as soon as it enters your code.",
          },
          {
            question:
              "What is unknown, and how is it different from any?",
            answer:
              "Both can hold any value, but unknown is the safe version. With any you can do anything unchecked. With unknown you can do nothing until you narrow it with typeof, instanceof or a validation library. Use it for parsed JSON, API responses and caught errors.",
          },
          {
            question:
              "When is using any acceptable?",
            answer:
              "In a few deliberate cases: while migrating a JavaScript codebase, to get it compiling before you type it properly; in quick prototypes and test mocks; or for a gap in a third-party library's types that's hard to model. Even then, prefer unknown when you can, keep any as local as possible, and leave a comment explaining why.",
          },
          {
            question:
              "What does noImplicitAny do?",
            answer:
              "When TypeScript can't work out a type, like an unannotated function parameter, it falls back to any. noImplicitAny turns that silent fallback into an error, so you have to write the type. It's part of strict.",
          },
          {
            question:
              "What is the never type?",
            answer:
              "never is the type with no values: something that can't happen. A function that always throws returns never. It's also what's left when narrowing removes every possibility, which is how exhaustiveness checks work. If you see never in an error like \"not assignable to parameter of type 'never'\", it usually means an empty array was inferred as never[].",
          },
          {
            question:
              "What's the difference between void and undefined?",
            answer:
              "void is used as a return type to mean callers shouldn't use the result: function logIt(msg: string): void. undefined is the type of an actual value. A callback typed to return void can be given a function that returns something, which is why nums.forEach(n => results.push(n)) is fine: the returned value is simply ignored.",
          },
          {
            question:
              "What's the difference between @ts-ignore and @ts-expect-error?",
            answer:
              "Both comments silence the type error on the next line. @ts-ignore stays silent forever, even after the problem is fixed. @ts-expect-error becomes an error itself if the next line has no type error, so TypeScript tells you to remove it once the problem is fixed. Prefer @ts-expect-error with a short reason, and treat both as a last resort.",
          },
          {
            question:
              "What's the difference between object, {} and Object as types?",
            answer:
              "object means any non-primitive value: objects, arrays and functions. {} means anything that isn't null or undefined, so even strings fit, which surprises people. Avoid both: use Record<string, unknown> for an object with unknown keys, or unknown for truly anything.",
          },
        ],
      },
      {
        slug: "objects-arrays-and-tuples",
        name: "Objects, Arrays and Tuples",
        description:
          "Typing objects, optional and readonly properties, arrays, tuples, index signatures and Record, Maps and Sets, excess property checks, Object.keys, and reusing parts of existing types.",
        cards: [
          {
            question:
              "How do you describe the shape of an object in TypeScript?",
            answer:
              "List its properties and their types: type User = { id: number; name: string; avatarUrl?: string }. Then annotate values with it: const u: User = {...}. TypeScript checks the required properties are present and gives autocomplete. Give the shape a name once it's reused.",
          },
          {
            question:
              "What does an optional property mean, and how is it different from a property typed as string | undefined?",
            answer:
              "email?: string means the property can be left out entirely. email: string | undefined means the property must be written, but can be undefined. Reading either gives string | undefined, so you must check it. Use ? for genuinely optional fields.",
          },
          {
            question:
              "What does readonly do on a property or an array?",
            answer:
              "readonly id: number makes assigning to that property a compile error, and readonly string[] removes methods like push and sort. It's good for props and config. It's compile-time only and shallow, so nested objects can still be changed.",
          },
          {
            question:
              "How do you type an array, and what is a tuple?",
            answer:
              "An array of one type is string[]. A tuple is an array with a fixed length where each position has its own type: let entry: [string, number] = [\"age\", 30]. useState returns a tuple, which is why const [count, setCount] gets precise types.",
          },
          {
            question:
              "What is an index signature, and when do you use one?",
            answer:
              "An index signature types an object used as a dictionary with unknown keys: type Scores = { [name: string]: number }. Record<string, number> means the same and is more common. Reading a missing key still types as number, so check for undefined.",
          },
          {
            question:
              "What is Record<K, V>, and when is it useful?",
            answer:
              "Record<K, V> is an object type with keys K and values V. With string keys it's a dictionary. With a union of keys it's exhaustive: Record<Status, string> must have an entry for every status, so adding a status causes an error until you add its label.",
          },
          {
            question:
              "What are excess property checks?",
            answer:
              "When you assign an object literal directly to a typed variable, TypeScript errors on properties the type doesn't have, which catches typos like emial. It only applies to fresh object literals: build the object first and extra properties are allowed.",
          },
          {
            question:
              "Why does Object.keys(obj) return string[] instead of the object's own keys?",
            answer:
              "An object typed { a: number } might have extra properties at runtime, so TypeScript can't promise every key is \"a\". Object.keys gives string[], and then obj[key] errors. If you know the exact keys, cast: Object.keys(obj) as (keyof typeof obj)[].",
          },
          {
            question:
              "How do you type Maps and Sets?",
            answer:
              "Pass the key and value types: new Map<string, User>() and new Set<number>(). Without them, an empty new Map() is Map<any, any>. map.get(id) returns User | undefined, so check the result before using it.",
          },
          {
            question:
              "How do you get the type of a property or an array element from an existing type?",
            answer:
              "Use an indexed access type, which reads a type the way you read a value: User[\"address\"] is the type of the address property. For arrays, index with [number] to get the element type: ProductsResponse[\"items\"][number].",
          },
          {
            question:
              "How should you organize types for nested data?",
            answer:
              "Name the pieces and compose them instead of writing one giant inline type: type OrderItem = {...}; type Order = { id: string; items: OrderItem[]; shippingAddress: Address }. Pieces can be reused and error messages get shorter. Keep shared types in one exported place.",
          },
        ],
      },
      {
        slug: "interfaces-type-aliases-and-intersections",
        name: "Interfaces, Type Aliases and Intersections",
        description:
          "Interfaces versus type aliases, extending and declaration merging, intersection types and their conflicts, and how classes use implements, access modifiers and parameter properties.",
        cards: [
          {
            question:
              "What is an interface in TypeScript?",
            answer:
              "An interface names the shape of an object: interface User { id: number; name: string }. It can extend others, and a class can promise to match one with implements. Like all types, it's erased at compile time, so it costs nothing at runtime.",
          },
          {
            question:
              "What is a type alias?",
            answer:
              "A type alias gives a name to any type, with type Name = .... Unlike an interface, it isn't limited to object shapes: it can name a union, a tuple or a function type. It's just another name, not a new type.",
          },
          {
            question:
              "What's the difference between an interface and a type alias, and which should you use?",
            answer:
              "For plain object shapes they're nearly interchangeable. Only type can describe unions and tuples, while interfaces can be extended and reopened with declaration merging. The honest answer: both work, so follow one convention across the codebase.",
          },
          {
            question:
              "What is declaration merging?",
            answer:
              "If you declare two interfaces with the same name, TypeScript merges them into one. Type aliases can't do this. It's how you add properties to types you don't own, like Express's Request. The downside is that an accidental duplicate name merges silently.",
          },
          {
            question:
              "How do you extend one object type with another?",
            answer:
              "With interfaces, use extends: interface Admin extends User { permissions: string[] }. With type aliases, use an intersection: type Admin = User & { permissions: string[] }. The difference shows with conflicting properties: extends errors right away, while & silently combines them.",
          },
          {
            question:
              "What is an intersection type?",
            answer:
              "A & B is a type that has everything from both A and B, so a value must satisfy both. It combines object types: type Post = PostFields & WithTimestamps. In React it's common for adding your own props to a native element's props.",
          },
          {
            question:
              "Why does a union of two object types give you fewer usable properties, while an intersection gives you more?",
            answer:
              "A union A | B allows more values, but you don't know which one you have, so you can only use the properties they share. An intersection A & B allows only values that are both, so every property of A and B is guaranteed. More possible values means fewer guaranteed properties.",
          },
          {
            question:
              "What happens when you intersect object types with conflicting properties?",
            answer:
              "TypeScript intersects the property types too. { id: string } & { id: number } gives id the type never, so no real value can satisfy it. interface extends reports this conflict immediately, which is why it's safer for building on a type.",
          },
          {
            question:
              "How does a class use an interface with implements?",
            answer:
              "implements makes TypeScript check that a class has everything an interface requires and report anything missing. It's only a check and adds no code. Because of structural typing, any object with the right shape is accepted anyway, whether or not its class says implements.",
          },
          {
            question:
              "What do public, private and protected do in TypeScript, and how do they differ from #private fields?",
            answer:
              "public (the default), private and protected are checked at compile time only. In the running JavaScript a private field is an ordinary property anyone can read. JavaScript's own #field syntax is enforced at runtime, so use it when privacy has to be real.",
          },
          {
            question:
              "What are parameter properties, and why do some teams avoid them?",
            answer:
              "constructor(private readonly db: Database) {} is a shorthand that declares a field and assigns the argument in one place. It's common in Angular and NestJS. Because it generates code instead of just removing types, tools that only strip types can't run it, so some teams avoid it.",
          },
        ],
      },
      {
        slug: "functions",
        name: "Functions",
        description:
          "Typing parameters and return values, function types, optional, default and rest parameters, destructured parameters, callbacks, async functions, overloads, and functions that never return.",
        cards: [
          {
            question:
              "How do you type a function's parameters and return value?",
            answer:
              "Put a type after each parameter and, optionally, after the parameter list for the return: function add(a: number, b: number): number { return a + b; }. Parameters need types, since TypeScript can't infer them. The return type is inferred if you leave it out.",
          },
          {
            question:
              "How do you write the type of a function itself?",
            answer:
              "Use a function type expression: type Formatter = (value: number) => string. A function assigned to that type gets its parameter types from it. Function types are mostly used for callbacks and props, like onChange: (value: string) => void.",
          },
          {
            question:
              "How do you type optional and default parameters?",
            answer:
              "An optional parameter takes a ?: function greet(name: string, greeting?: string). Inside, greeting is string | undefined, so you must handle the missing case. A default value, greeting = \"Hello\", makes it optional and gives it the type string.",
          },
          {
            question:
              "How do you type rest parameters?",
            answer:
              "A rest parameter collects the remaining arguments into an array, so annotate it as an array: function sum(...nums: number[]): number. Calls like sum(1, 2, 3) are then checked.",
          },
          {
            question:
              "How do you type a destructured object parameter, and what's the common mistake?",
            answer:
              "The type goes after the whole pattern: function createUser({ name, age }: { name: string; age?: number }), or use a named type. The common mistake is { name: string }, which isn't a type: in destructuring it means rename name to a variable called string.",
          },
          {
            question:
              "How do you type a callback parameter?",
            answer:
              "Write the callback's function type where the parameter is declared: function fetchUsers(onDone: (users: User[]) => void). Callers can then pass an inline function, and its parameters are typed through context, so you don't annotate them.",
          },
          {
            question:
              "How do you type an async function?",
            answer:
              "Its return type is a Promise of whatever it returns: async function getUser(id: string): Promise<User>. Awaiting it gives a User. Careful: res.json() returns any, so TypeScript accepts it as a User without checking. Runtime validation is what makes it true.",
          },
          {
            question:
              "What are function overloads, and when would you use them?",
            answer:
              "Overloads give one function several call signatures, so the return type can depend on the arguments: function parse(input: string): Data; function parse(input: string[]): Data[]; followed by one implementation. A union or generic is usually simpler, so use overloads only when needed.",
          },
          {
            question:
              "What return type should a function have when it might not find a result?",
            answer:
              "Put the missing case in the return type: function findUser(id: string): User | undefined, like Array find. Callers then have to check for undefined, so it can't be forgotten. Throwing an error is the alternative when a missing value is truly exceptional.",
          },
          {
            question:
              "What's the return type of a function that always throws?",
            answer:
              "never, because it never returns normally: function fail(message: string): never { throw new Error(message); }. TypeScript knows code after a call to it can't run, so const user = users.find(...) ?? fail(\"missing\") gives user the type User.",
          },
        ],
      },
      {
        slug: "narrowing-and-type-guards",
        name: "Narrowing and Type Guards",
        description:
          "How TypeScript narrows unions with control flow, the checks it understands, truthiness pitfalls, type predicates, assertion functions, the non-null assertion, and typing caught errors.",
        cards: [
          {
            question:
              "What is narrowing in TypeScript?",
            answer:
              "Narrowing is TypeScript following your checks to work out a more specific type inside a branch. Given id: string | number, inside if (typeof id === \"string\") it knows id is a string, and in the else branch a number. You just write ordinary JavaScript checks.",
          },
          {
            question:
              "Which checks does TypeScript understand for narrowing?",
            answer:
              "typeof for primitives, truthiness, === against null or undefined, the in operator, instanceof for classes, Array.isArray, and checking a discriminant property like result.status === \"success\". For anything else, you can write your own type predicate.",
          },
          {
            question:
              "What are the pitfalls of narrowing with truthiness checks?",
            answer:
              "if (value) removes null and undefined, but it also skips 0, \"\" and false, which are often valid values. if (count) treats a count of 0 as missing. When zero or empty is real, check explicitly: if (count !== undefined).",
          },
          {
            question:
              "How does the in operator narrow a type?",
            answer:
              "\"email\" in contact checks at runtime whether the object has that property, and TypeScript narrows a union to the members that have it. It's useful for unions without a shared discriminant. If you control the types, a discriminant like kind is usually clearer.",
          },
          {
            question:
              "When do you use instanceof for narrowing, and when doesn't it work?",
            answer:
              "instanceof checks whether an object was made by a class, so if (error instanceof Error) gives you error.message. It works for classes because they exist at runtime. It doesn't work for interfaces or type aliases, which are erased: use a discriminant property or in instead.",
          },
          {
            question:
              "What is a type predicate (a user-defined type guard)?",
            answer:
              "A function whose return type is value is User tells TypeScript the argument is a User whenever it returns true: function isUser(value: unknown): value is User {...}. Then if (isUser(data)) narrows data. TypeScript trusts the body, so an incomplete check makes the narrowing wrong.",
          },
          {
            question:
              "How do you remove undefined or null values from an array in a type-safe way?",
            answer:
              "In TypeScript 5.5 and later, .filter(n => n !== undefined) on a (string | undefined)[] infers string[]. In older versions, write the predicate yourself: .filter((n): n is string => n !== undefined). filter(Boolean) doesn't narrow the type and also drops 0 and \"\".",
          },
          {
            question:
              "What is an assertion function?",
            answer:
              "An assertion function throws if a condition is false, and is declared so TypeScript narrows after the call: function assertDefined<T>(value: T): asserts value is NonNullable<T>. After assertDefined(user), user is no longer possibly undefined.",
          },
          {
            question:
              "What does the non-null assertion operator ! do, and when is it risky?",
            answer:
              "value! tells TypeScript to treat a value as not null or undefined, like document.getElementById(\"root\")!. It adds no runtime check, so if you're wrong you get the crash strictNullChecks was meant to prevent. Prefer a real check or optional chaining.",
          },
          {
            question:
              "Why is narrowing sometimes lost inside callbacks?",
            answer:
              "Narrowing applies at a point in the code, but a callback runs later, when the value could have changed, so TypeScript may go back to the wider type. The simple fix is to copy the narrowed value into a const before the callback.",
          },
          {
            question:
              "How should you handle the error in a catch block in TypeScript?",
            answer:
              "With strict on, the caught error is typed unknown, because JavaScript lets you throw anything. Narrow it before use: catch (error) { const message = error instanceof Error ? error.message : String(error); }.",
          },
        ],
      },
      {
        slug: "data-from-outside-apis-json-and-validation",
        name: "Data from Outside: APIs, JSON and Validation",
        description:
          "Why types don't protect you from runtime data, casting versus validating, Zod and z.infer, typing fetch helpers, env vars, JSON.parse, URL params and dates, and sharing types with the server.",
        cards: [
          {
            question:
              "Why can't TypeScript protect you from bad data coming from an API?",
            answer:
              "Types only exist while compiling, but API data only exists at runtime. res.json() returns any, so whatever type you give it is just your claim. If the backend renames a field, your code still compiles and breaks at runtime. The same goes for forms, localStorage and request bodies.",
          },
          {
            question:
              "What's wrong with writing const user = (await res.json()) as User?",
            answer:
              "It's a cast, not a check. It tells TypeScript to treat the data as a User without looking at it, so a missing field or an error response passes as valid. Safer is to treat the result as unknown and validate it where it enters your code.",
          },
          {
            question:
              "How do you validate external data at runtime in a TypeScript app?",
            answer:
              "Check the data at the boundary where it enters your code, and trust your types only after that. A schema library like Zod lets you describe the expected shape once, parse the data, and get either typed data or a clear error.",
          },
          {
            question:
              "How does Zod work with TypeScript?",
            answer:
              "You define a schema as a runtime value: const UserSchema = z.object({ id: z.number(), email: z.string() }). Then type User = z.infer<typeof UserSchema> derives the TypeScript type from it, so the two can't drift apart. UserSchema.parse(data) checks the data and returns it typed.",
          },
          {
            question:
              "What's the difference between parse and safeParse in Zod?",
            answer:
              "parse returns the typed data or throws a ZodError. safeParse never throws: it returns { success: true, data } or { success: false, error }. Use safeParse for user input, like a request body, where you want to send back the validation errors.",
          },
          {
            question:
              "How would you type a reusable fetch helper?",
            answer:
              "A generic getJson<T>(url): Promise<T> is common, but T is only a cast, because nothing checks the response. A safer version takes a Zod schema and ends with return schema.parse(await res.json()), so callers get inferred types and bad responses fail with a clear error.",
          },
          {
            question:
              "Why is process.env.SOMETHING typed string | undefined, and how should you handle it?",
            answer:
              "Any environment variable might not be set, so Node types it string | undefined, and every value is a string, even PORT=3000. Validate them once at startup, for example with a schema, and export a typed config object, so a missing variable fails immediately.",
          },
          {
            question:
              "What does JSON.parse return, and how should you handle it?",
            answer:
              "JSON.parse returns any, so whatever you assign it to looks typed but isn't checked. Treat the result as unknown and validate it with a schema or type predicate. Also wrap it in try/catch, because invalid JSON throws.",
          },
          {
            question:
              "How should you type URL params and query strings?",
            answer:
              "As strings, because that's all they are: req.params.id in Express is a string, and React Router's useParams gives string | undefined. Convert and validate before use, like Number(req.params.id) and a check that it's an integer. Typing an id param as a number is a lie the compiler can't catch.",
          },
          {
            question:
              "Why do dates cause problems when typing API responses?",
            answer:
              "JSON has no date type, so a Date on the server arrives as an ISO string. If your type says createdAt: Date, calling getTime() compiles but crashes at runtime. Type it as string and convert with new Date(...), or let a schema like z.coerce.date() do it.",
          },
          {
            question:
              "How do you share types between a React frontend and an Express backend?",
            answer:
              "Put the types, or better the Zod schemas, in a shared folder or package that both apps import, so changing the API shape breaks the client build instead of production. Shared types should describe what goes over the wire, like dates as strings, not internal database rows.",
          },
        ],
      },
      {
        slug: "generics",
        name: "Generics",
        description:
          "What generics are and why they beat any, inferred and explicit type arguments, constraints, keyof and typeof, generic types, defaults, when not to use them, and reading mapped and conditional types.",
        cards: [
          {
            question:
              "What are generics?",
            answer:
              "Generics are type parameters: placeholders for a type that's filled in when the function is used. function first<T>(items: T[]): T | undefined returns a string for a string[] and a User for a User[]. You already use them: Array<T>, Promise<T> and useState<T>.",
          },
          {
            question:
              "Why use a generic instead of any?",
            answer:
              "Both accept any type, but any throws the information away, while a generic keeps it. With function first<T>(items: T[]): T | undefined, TypeScript knows the result is a User, so you get autocomplete and typos are caught. With any, first(users).nmae compiles and crashes.",
          },
          {
            question:
              "Do you have to pass type arguments to generics explicitly?",
            answer:
              "Usually not: TypeScript infers them, so first([\"a\", \"b\"]) sets T to string. You pass them when there's nothing to infer from, like new Map<string, number>(), or when inference is too narrow, like useState<User | null>(null).",
          },
          {
            question:
              "What is a generic constraint?",
            answer:
              "A constraint limits what a type parameter can be, using extends, so you can use its properties: function findById<T extends { id: string }>(items: T[], id: string). Inside, TypeScript knows every T has an id. Without the constraint, item.id would be an error.",
          },
          {
            question:
              "How do you write a function that safely reads an object's property by key?",
            answer:
              "Use two type parameters, with the key limited to the object's keys: function getProperty<T, K extends keyof T>(obj: T, key: K): T[K]. The return type follows whichever key you pass, and a typo in the key is a compile error.",
          },
          {
            question:
              "What do keyof and typeof do in a type position?",
            answer:
              "keyof Type gives the union of a type's property names, like \"id\" | \"name\". typeof value, used where a type is expected, gives the type of a runtime value. Together, keyof typeof obj gives the keys of an actual object. Don't confuse it with JavaScript's runtime typeof.",
          },
          {
            question:
              "How do you write a generic type or interface?",
            answer:
              "Add type parameters after the name and use them inside: type ApiResponse<T> = { data: T; error: string | null }. Then fill them in where used: ApiResponse<User>. One definition covers a whole family of shapes instead of copying a type for each.",
          },
          {
            question:
              "What are default type parameters?",
            answer:
              "A type parameter can have a default used when no argument is given: type ApiResponse<T = unknown> = { data: T }. Then plain ApiResponse means ApiResponse<unknown>. You'll mostly see this in library types.",
          },
          {
            question:
              "When should you not use a generic?",
            answer:
              "When the type parameter doesn't connect anything. A generic is useful when it links two places, like input to output. function logValue<T>(value: T) uses T only once, so it adds nothing over unknown. Don't make it generic until you need it for a second type.",
          },
          {
            question:
              "What is a mapped type?",
            answer:
              "A mapped type builds a new object type by going over the keys of another: type Optional<T> = { [K in keyof T]?: T[K] } makes every property optional. Partial, Readonly and Pick are built this way. At junior level, being able to read one is enough.",
          },
          {
            question:
              "What is a conditional type?",
            answer:
              "A conditional type picks one type or another depending on a condition, like a ternary for types: type IsString<T> = T extends string ? true : false. Built-in helpers like NonNullable and ReturnType use them. You'll mostly read these, not write them.",
          },
        ],
      },
      {
        slug: "utility-types",
        name: "Utility Types",
        description:
          "The built-in utility types: Partial, Required, Pick, Omit, Exclude, Extract, NonNullable, ReturnType, Parameters and Awaited, and how to combine them to derive create and update types.",
        cards: [
          {
            question:
              "What are utility types?",
            answer:
              "Utility types are generic types built into TypeScript that turn one type into another, so you derive related types instead of copying them. Partial<User> makes every field optional, Pick<User, \"id\" | \"name\"> keeps two fields. When User changes, the derived types update too.",
          },
          {
            question:
              "What do Partial and Required do?",
            answer:
              "Partial<T> makes every property optional, so Partial<User> accepts {} or a few fields. It's the usual type for update payloads like a PATCH body. Required<T> does the opposite and removes every ?. Both are shallow.",
          },
          {
            question:
              "What do Pick and Omit do?",
            answer:
              "Pick<T, Keys> keeps only the listed properties, and Omit<T, Keys> keeps everything except them: Omit<User, \"passwordHash\"> is a public user. Gotcha: Omit doesn't check that the keys exist, so a typo silently removes nothing.",
          },
          {
            question:
              "How would you type the create and update payloads for a resource from one User type?",
            answer:
              "Derive them from User so they stay in sync: type NewUser = Omit<User, \"id\" | \"createdAt\"> for creation, since the database generates those, and type UserUpdate = Partial<NewUser> for a PATCH. Adding a field to User then updates both.",
          },
          {
            question:
              "What do Exclude and Extract do?",
            answer:
              "They work on union types, not object properties. Exclude<\"admin\" | \"editor\" | \"viewer\", \"admin\"> removes members, giving \"editor\" | \"viewer\". Extract keeps only the matching members. Use them to build a narrower set of options.",
          },
          {
            question:
              "What's the difference between Omit and Exclude?",
            answer:
              "Omit works on an object type and removes properties: Omit<User, \"password\">. Exclude works on a union and removes members: Exclude<Status, \"deleted\">. Mixing them up gives odd results: Exclude<User, \"password\"> just returns User unchanged.",
          },
          {
            question:
              "What does NonNullable do?",
            answer:
              "NonNullable<T> removes null and undefined from a type: NonNullable<string | null | undefined> is string. It's useful when a type comes from elsewhere, like an optional prop, and you need the version that's definitely present.",
          },
          {
            question:
              "What do ReturnType and Parameters do?",
            answer:
              "They extract types from a function type, which you get with typeof. ReturnType<typeof createStore> is whatever createStore returns, and Parameters<typeof sendEmail> is a tuple of its parameter types. They're useful when a library doesn't export those types.",
          },
          {
            question:
              "What does Awaited do?",
            answer:
              "Awaited<T> gives the type a promise resolves to, unwrapping nested promises: Awaited<Promise<User>> is User. It's usually combined with ReturnType for async functions: type UserResult = Awaited<ReturnType<typeof fetchUser>>, since ReturnType alone would give Promise<User>. It's also how TypeScript types await and Promise.all internally.",
          },
          {
            question:
              "How do you combine utility types for more specific shapes?",
            answer:
              "Nest and intersect them. Partial<Pick<User, \"name\" | \"email\">> means name and email, both optional. \"id required, everything else optional\" is Pick<User, \"id\"> & Partial<Omit<User, \"id\">>. If it gets hard to read, name it with a type alias.",
          },
        ],
      },
      {
        slug: "typescript-in-react-props-state-and-hooks",
        name: "TypeScript in React: Props, State and Hooks",
        description:
          "Typing component props and children, React.FC, optional props with defaults, callback props, useState, useRef, useReducer, Context and custom hooks, and typing ref props in React 19.",
        cards: [
          {
            question:
              "How do you type a React component's props?",
            answer:
              "Define a type for the props object and annotate the destructured parameter: type UserCardProps = { name: string; isAdmin?: boolean }; function UserCard({ name, isAdmin = false }: UserCardProps). Missing or misspelled props then become compile errors, and the editor autocompletes them.",
          },
          {
            question:
              "How do you type the children prop, and what's the difference between ReactNode and JSX.Element?",
            answer:
              "Type children as React.ReactNode, which covers everything React can render: elements, strings, numbers, arrays and null. JSX.Element is only a single element, so children typed that way would reject plain text like <Card>Hello</Card>.",
          },
          {
            question:
              "Should you use React.FC to type components?",
            answer:
              "You can, but you don't have to, and many teams don't. React.FC<CardProps> types the props and return value, but plain functions with typed props are simpler and work with generic components. The props type is what matters, so follow the codebase's convention.",
          },
          {
            question:
              "How do optional props and default values work together in TypeScript?",
            answer:
              "Mark the prop optional in the type and give it a default when destructuring: function Button({ size = \"md\" }: ButtonProps). Callers can leave size out, and inside the component it's never undefined. Without a default, an optional prop must be checked.",
          },
          {
            question:
              "How do you type a callback prop, like onSelect or onDelete?",
            answer:
              "Give it a function type in the props: onToggle: (id: string) => void. The child calls onToggle(todo.id), and the parent passes any function that matches, with parameters typed through context. Use void as the return type unless the parent needs a value.",
          },
          {
            question:
              "How do you type useState, and when do you need to pass the type explicitly?",
            answer:
              "Usually you don't: useState(0) is inferred as a number. Pass a type when the initial value doesn't describe every value the state will hold: useState<User | null>(null), because plain null would make it null forever, or useState<Todo[]>([]), because [] would be never[].",
          },
          {
            question:
              "How do you type useRef for a DOM element and for a value you want to keep between renders?",
            answer:
              "For a DOM element, pass the element type and null: useRef<HTMLInputElement>(null), then <input ref={inputRef} />. ref.current is HTMLInputElement | null, so check it or use inputRef.current?.focus(). For a mutable value like a timer id, include the empty state in the type.",
          },
          {
            question:
              "How do you type useReducer?",
            answer:
              "Type the actions as a discriminated union: type Action = { type: \"increment\" } | { type: \"add\"; amount: number }. In the reducer's switch on action.type, each case is narrowed, so action.amount only exists where it should, and dispatch({ type: \"add\" }) without an amount is a compile error.",
          },
          {
            question:
              "How do you type a Context so components don't need null checks everywhere?",
            answer:
              "Create the context with a null default, then wrap it in a custom hook that checks once: const ctx = useContext(AuthContext); if (!ctx) throw new Error(\"useAuth must be used inside AuthProvider\"); return ctx; Components then get the value with no null, and misuse fails loudly.",
          },
          {
            question:
              "How do you type a custom hook that returns a tuple, like [value, toggle]?",
            answer:
              "Returning an array literal gives a mixed array type, so each destructured item gets the whole union. Fix it with return [on, toggle] as const, or annotate the return type: [boolean, () => void]. If a hook returns more than two or three values, return an object instead.",
          },
          {
            question:
              "How do you type a state setter passed down as a prop?",
            answer:
              "Its type is React.Dispatch<React.SetStateAction<string>>, which accepts a value or an updater function. It works, but passing a narrower callback like onFilterChange: (value: string) => void is often better, because the child doesn't depend on how the parent stores its state.",
          },
          {
            question:
              "How do you type a ref prop on your own component in React 19?",
            answer:
              "In React 19, ref is an ordinary prop on function components, so forwardRef isn't needed. Add it to the props type: ref?: React.Ref<HTMLInputElement>, then destructure it and pass it to the element.",
          },
        ],
      },
      {
        slug: "typescript-in-react-events-and-reusable-components",
        name: "TypeScript in React: Events and Reusable Components",
        description:
          "Typing change, submit, click and keyboard events, target versus currentTarget, wrapping native elements with ComponentProps, generic components, and props that depend on each other.",
        cards: [
          {
            question:
              "How do you type an onChange handler for an input?",
            answer:
              "If you write it inline, onChange={e => setName(e.target.value)}, e is typed for you. For a separate handler, annotate the event: function handleChange(e: React.ChangeEvent<HTMLInputElement>). Use HTMLSelectElement for a select and HTMLTextAreaElement for a textarea.",
          },
          {
            question:
              "How do you type a form submit handler?",
            answer:
              "Annotate the event as React.FormEvent<HTMLFormElement>: function handleSubmit(e: React.FormEvent<HTMLFormElement>) { e.preventDefault(); ... }. Newer @types/react mark it deprecated in favor of React.SubmitEvent, used the same way. e.currentTarget is the form element.",
          },
          {
            question:
              "How do you type click and keyboard events in React?",
            answer:
              "Use the matching event type with the element it's attached to: React.MouseEvent<HTMLButtonElement> for onClick on a button, and React.KeyboardEvent<HTMLInputElement> for onKeyDown on an input, where e.key gives \"Enter\" and so on.",
          },
          {
            question:
              "What's the quickest way to find the right type for a React event?",
            answer:
              "Write the handler inline first, onChange={e => ...}, and hover over e in your editor. TypeScript shows the exact type, like React.ChangeEvent<HTMLInputElement>, which you can copy into a separate handler.",
          },
          {
            question:
              "What's the difference between e.target and e.currentTarget in typed React events?",
            answer:
              "e.currentTarget is the element the handler is attached to, so it's typed precisely, like HTMLButtonElement. e.target is whatever element the event started on, maybe a child icon, so it's typed only as EventTarget. When you need the element the handler is on, use currentTarget.",
          },
          {
            question:
              "How do you type a component that wraps a native element and accepts all its props?",
            answer:
              "Start from the element's own props with ComponentProps and add yours: type ButtonProps = React.ComponentProps<\"button\"> & { variant?: \"primary\" | \"secondary\" }. Then spread the rest onto the button, so callers can pass onClick, disabled and aria attributes without you listing them.",
          },
          {
            question:
              "What is a generic component, and when would you write one?",
            answer:
              "A generic component has a type parameter, so its props depend on the data you give it: function List<T>({ items, renderItem }: { items: T[]; renderItem: (item: T) => React.ReactNode }). With items={users}, T is inferred as User, so renderItem's parameter is typed automatically.",
          },
          {
            question:
              "How do you write a generic arrow-function component in a .tsx file?",
            answer:
              "In a .tsx file, const List = <T>(props) => ... doesn't parse, because <T> looks like a JSX tag. Add a trailing comma, <T,>, or use a function declaration, which avoids the problem.",
          },
          {
            question:
              "How do you type props where some props only make sense together?",
            answer:
              "Use a discriminated union for the props: type ButtonProps = { as: \"link\"; href: string } | { as: \"button\"; onClick: () => void }. Passing href without as=\"link\" is then a compile error, and inside the component you check props.as before using the other props.",
          },
        ],
      },
      {
        slug: "typescript-with-node-and-express",
        name: "TypeScript with Node and Express",
        description:
          "Setting up a TypeScript Express API, typing handlers, params, bodies and responses, adding req.user, typing error middleware and pg query results, and ES module import paths.",
        cards: [
          {
            question:
              "How do you set up an Express API with TypeScript?",
            answer:
              "Install typescript, @types/express and @types/node as dev dependencies, plus tsx to run files in development. In tsconfig, turn on strict and set an outDir like dist. Add a tsc --noEmit script for type checking, and for production compile with tsc and run node dist/server.js.",
          },
          {
            question:
              "How do you type an Express route handler?",
            answer:
              "Inline handlers get req and res typed for you. In a separate controller file, import the types and annotate them: import type { Request, Response } from \"express\"; function getUser(req: Request, res: Response). The types give autocomplete but don't know what the client actually sent.",
          },
          {
            question:
              "How do you type req.params, req.body and the response body in Express?",
            answer:
              "Request takes type parameters in order: params, response body, request body, query. Request<{ id: string }, UserResponse, UpdateUserBody> is typed, but req.body is only labeled, not checked. Validate the body with a schema and use the parsed result.",
          },
          {
            question:
              "How do you add a user property to Express's Request type after authentication middleware?",
            answer:
              "Use declaration merging to extend Express's Request interface in a .d.ts file: declare global { namespace Express { interface Request { user?: AuthUser } } }. Keeping it optional is honest, because routes without the auth middleware won't have it.",
          },
          {
            question:
              "How do you type Express error-handling middleware?",
            answer:
              "It must take four parameters, which is how Express recognizes it: (err: unknown, req: Request, res: Response, next: NextFunction). Type err as unknown and narrow it, because anything can be thrown. A common pattern is a custom AppError class with a statusCode.",
          },
          {
            question:
              "How do you type the rows returned by node-postgres?",
            answer:
              "pool.query accepts a row type: pool.query<UserRow>(\"SELECT ...\") gives rows the type UserRow[]. Like a cast, nothing checks the SQL really returns those columns. Also remember pg returns bigint and numeric columns as strings.",
          },
          {
            question:
              "Why do relative imports in a Node TypeScript project need a .js extension?",
            answer:
              "Node's ES modules need the real file name in an import, because Node doesn't guess extensions. TypeScript doesn't rewrite import paths by default, so you write \"./db.js\" in the .ts file, the name the file will have after compiling, and TypeScript knows to look at db.ts.",
          },
        ],
      },
      {
        slug: "common-typescript-errors-and-fixes",
        name: "Common TypeScript Errors and Fixes",
        description:
          "What the errors you'll see most often mean and how to fix them properly: possibly undefined, not assignable, missing properties, implicit any, indexing with a string, missing declarations and more.",
        cards: [
          {
            question:
              "What does \"Object is possibly 'undefined'\" (or \"'x' is possibly 'null'\") mean, and how do you fix it?",
            answer:
              "The value's type includes undefined or null, like the result of Array find or document.querySelector, and you're using it as if it's always there. Handle the missing case with an if check, optional chaining or a ?? default. Avoid silencing it with !, because it's a real possible crash.",
          },
          {
            question:
              "What does \"Type 'string' is not assignable to type '\"admin\" | \"user\"'\" usually mean?",
            answer:
              "A value was widened to string, so TypeScript can't prove it's one of the allowed literals. It happens with let variables and object properties like const opts = { role: \"admin\" }. Fix it by annotating where the value is created, or using as const.",
          },
          {
            question:
              "What does \"Property 'x' does not exist on type 'Y'\" mean?",
            answer:
              "TypeScript can't find that property on the type you have. Common causes are a typo, a missing property in your type, or a union you haven't narrowed yet. Fix the cause by narrowing or updating the type, rather than casting to any.",
          },
          {
            question:
              "What does \"Type 'X' is missing the following properties from type 'Y'\" mean?",
            answer:
              "You're passing an object that doesn't have every required property of the expected type, common with mock data or missing React props. Supply the missing fields, mark them optional with ? if they truly are, or use a smaller type like Pick if the function needs only some.",
          },
          {
            question:
              "What does \"Parameter 'x' implicitly has an 'any' type\" mean?",
            answer:
              "TypeScript can't work out a parameter's type, so it would fall back to any, and noImplicitAny makes that an error. It happens with unannotated parameters and callbacks defined outside where they're used. Annotate the parameter, or move the callback inline so context types it.",
          },
          {
            question:
              "What does \"Element implicitly has an 'any' type because expression of type 'string' can't be used to index type\" mean?",
            answer:
              "You're reading obj[key] where key is a plain string, but the object only has specific keys. Fix it by typing the key as keyof typeof obj, or by typing the object as Record<string, string> if it really can have any key.",
          },
          {
            question:
              "What does \"Argument of type 'string | undefined' is not assignable to parameter of type 'string'\" mean?",
            answer:
              "You're passing a value that might be undefined to something that needs a definite value, like process.env.X, useParams() or a find() result. Check it first, for example if (!id) return <NotFound />;, and TypeScript narrows it to string. A ?? default also works.",
          },
          {
            question:
              "What does \"Could not find a declaration file for module 'x'\" mean?",
            answer:
              "The package is plain JavaScript with no types. First try installing community types: npm i -D @types/x. If none exist, add a declaration file with declare module \"x\";, which types the whole module as any.",
          },
          {
            question:
              "What does \"No overload matches this call\" mean, and how do you read it?",
            answer:
              "The function has several signatures and your arguments fit none of them. TypeScript lists why each failed, and the last is usually most relevant. A common case is reduce with {} as the start value: type it with items.reduce<Record<string, number>>(...).",
          },
          {
            question:
              "Why might the app build and run even though the editor shows type errors?",
            answer:
              "Vite, esbuild and tsx only remove types, they don't check them, so the dev server and vite build can succeed with errors. Only tsc type-checks, so your build script and CI should run tsc --noEmit.",
          },
          {
            question:
              "What does \"Cannot redeclare block-scoped variable\" mean in a .ts file that seems fine?",
            answer:
              "TypeScript treats a file with no import or export as a script, so its top-level variables share one global scope with other files. Two files that both declare const name clash. Make the file a module by adding an import or export, even export {};.",
          },
        ],
      },
    ],
  },
  {
    slug: "web-fundamentals",
    name: "Web Fundamentals",
    description:
      "How the web works under the hood: clients and servers, DNS and TCP, HTTP, REST APIs, authentication, cookies, CORS and common web attacks with their defenses.",
    sets: [
      {
        slug: "how-the-web-works",
        name: "How the Web Works",
        description:
          "Clients and servers, what happens when you load a page, DNS, TCP/IP, HTTPS, static vs dynamic sites, server-rendered vs API-powered sites, and the Network tab.",
        cards: [
          {
            question:
              "What is the client-server model?",
            answer:
              "Clients, like browsers or mobile apps, send requests to servers, which store data and run application logic, then send back responses. The client handles the interface, and the server handles things like databases, authentication and business rules. A server can be a physical machine or a program running on one, and one server serves many clients.",
          },
          {
            question:
              "What is the request-response model?",
            answer:
              "The client always starts: it sends a request to a server, and the server sends back one response with the data or the result. The server doesn't push anything on its own in plain HTTP. Loading a web page is this model in action: the browser requests the HTML, then makes more requests for the CSS, JavaScript and images the HTML references.",
          },
          {
            question:
              "What are the parts of a URL?",
            answer:
              "Take https://shop.example.com/products/42?sort=price#reviews. https is the scheme (protocol), shop.example.com is the host, /products/42 is the path, sort=price is the query string and reviews is the fragment. A port can follow the host, but it's usually left out because the scheme has a default.",
          },
          {
            question:
              "What happens when you type a URL into the browser and press Enter?",
            answer:
              "The browser finds the server's IP address through DNS. It opens a connection to that server (with a TLS handshake for HTTPS) and sends an HTTP request. The server responds with HTML, and the browser parses it, requests the CSS, JavaScript and images it references, then builds the page and paints it on screen.",
          },
          {
            question:
              "What is DNS, and how does a lookup work?",
            answer:
              "DNS (Domain Name System) turns a domain name like example.com into the IP address of the server. The browser checks its own cache first, then the operating system's, then asks a DNS resolver, which looks the answer up through other DNS servers if it doesn't know it. Results are cached so repeat visits are fast.",
          },
          {
            question:
              "What do TCP and IP do?",
            answer:
              "They're the core protocols of the internet. IP (Internet Protocol) handles addressing and routing, so data packets reach the right destination. TCP (Transmission Control Protocol) sits on top and makes delivery reliable: it numbers the packets, resends any that get lost and puts them back in order. HTTP normally runs on top of TCP.",
          },
          {
            question:
              "When would you use UDP instead of TCP?",
            answer:
              "Use UDP when speed matters more than perfect delivery. It sends packets without a connection, retransmission or ordering, so there's less delay. Video calls, live streaming and online games use it, because a late packet is useless. TCP suits things that must arrive complete, like web pages and downloads.",
          },
          {
            question:
              "What's the difference between HTTP and HTTPS?",
            answer:
              "HTTPS is HTTP sent over a TLS-encrypted connection. It gives you encryption, so no one on the network can read the traffic, and integrity, so it can't be changed in transit. The server's certificate also proves you're talking to the real domain. Without it, anyone on the path, like public Wi-Fi, could read passwords and cookies.",
          },
          {
            question:
              "Why does loading one page take many requests, and can they run in parallel?",
            answer:
              "The first response is only the HTML, and every CSS file, script, image and font it references needs its own request. They can run in parallel, but browsers limit how many connections they open per server, so some requests wait. HTTP/2 lets many requests share one connection. Fewer and smaller files, caching and a CDN make pages load faster.",
          },
          {
            question:
              "What's the difference between front-end and back-end development?",
            answer:
              "The front end is everything that runs in the browser: the HTML, CSS and JavaScript that make up the interface users see and interact with. The back end is everything on the server: handling requests, business logic, authentication, talking to databases and returning responses. The front end consumes what the back end sends.",
          },
          {
            question:
              "What's the difference between a static and a dynamic website?",
            answer:
              "A static site is a set of pre-built files that the server returns exactly as stored, so every visitor gets the same page. A dynamic site runs server-side code on each request, often with a database, so the response can depend on the user. Static suits blogs and docs. Dynamic is needed for logins and carts.",
          },
          {
            question:
              "What's the difference between a server-rendered site and an API-powered site?",
            answer:
              "With server-side rendering, the server builds a complete HTML page for each request and the browser just displays it. In an API-powered site, the server returns raw data, usually JSON, and JavaScript in the browser builds the page. Server rendering gives a faster first load and easier SEO. The API approach feels more app-like.",
          },
          {
            question:
              "Why build an API instead of server-rendered pages?",
            answer:
              "One API can serve many kinds of clients: a web app, a mobile app, other servers or IoT devices. Front end and back end can then be built and deployed separately, by different teams. The trade-off is more work on the client, which has to fetch data and render it, plus extra concerns like CORS and token-based authentication.",
          },
          {
            question:
              "What is a CDN, and why do sites use one?",
            answer:
              "A CDN (Content Delivery Network) is a network of servers around the world that cache copies of your static files, like images, CSS and JavaScript. Users are served from a nearby location, so pages load faster and the origin server gets less load. It can also help absorb traffic spikes.",
          },
          {
            question:
              "What can you see in the browser's Network tab?",
            answer:
              "Every request the page makes, with its URL, method, status code, size and timing. Selecting one shows the request and response headers, the payload you sent and the response body. I use it to check that a request went to the right URL, what the server returned and why a call failed.",
          },
          {
            question:
              "Why would you disable the cache while using the Network tab?",
            answer:
              "With the cache on, the browser may serve files from its cache, so you don't see a real request and might be testing old code. Ticking \"Disable cache\" (it applies while DevTools is open) forces every request to go to the server. It also shows true load times for a first-time visitor. A hard reload or an incognito window gives a similar result.",
          },
          {
            question:
              "What are Core Web Vitals, and why should frontend developers care about them?",
            answer:
              "They're Google's metrics for user experience, and they affect search ranking. LCP measures how fast the main content loads, INP measures how quickly the page responds to input, and CLS measures how much the layout jumps around. Smaller images and less JavaScript help.",
          },
        ],
      },
      {
        slug: "http-in-depth",
        name: "HTTP in Depth",
        description:
          "HTTP messages, methods and their semantics (safe and idempotent), status codes, headers, caching and the differences between HTTP versions.",
        cards: [
          {
            question:
              "What is HTTP, and why is it called stateless?",
            answer:
              "HTTP (HyperText Transfer Protocol) is the set of rules clients and servers use to exchange requests and responses. It's stateless because each request is handled on its own, and the server remembers nothing about earlier ones. Anything that needs memory, like a login, is added on top with cookies, sessions or tokens.",
          },
          {
            question:
              "What are the parts of an HTTP request?",
            answer:
              "A request has a start line, headers and an optional body. The start line holds the method, the path and the HTTP version, like GET /users/42 HTTP/1.1. Headers are key-value pairs with metadata, like Content-Type and Authorization. The body carries data, such as JSON for a POST.",
          },
          {
            question:
              "What are the parts of an HTTP response?",
            answer:
              "A response has a status line, headers and an optional body. The status line holds the HTTP version and a status code with a short message, like HTTP/1.1 404 Not Found. Headers carry metadata such as Content-Type and Set-Cookie. The body holds the content: HTML, JSON, an image and so on.",
          },
          {
            question:
              "What are the main HTTP methods?",
            answer:
              "GET reads data, POST creates a resource or triggers an action, PUT replaces a resource, PATCH changes part of a resource and DELETE removes it. They map onto create, read, update and delete (CRUD). Two others come up often: HEAD returns only the headers of a GET, and OPTIONS asks what a server allows, as in CORS preflights.",
          },
          {
            question:
              "What's the difference between GET and POST?",
            answer:
              "GET asks for data and must not change anything on the server. Its parameters go in the URL, so it can be cached, bookmarked, repeated safely and is stored in logs and history. POST sends data in the body to create something or trigger an action. It isn't cached by default, and repeating it can create duplicates. Never put secrets in a GET URL.",
          },
          {
            question:
              "What's the difference between PUT and PATCH?",
            answer:
              "PUT replaces the whole resource with the body you send, so fields you leave out are removed or reset. PATCH changes only the fields you send, so it's the usual choice for editing a few fields. PUT is idempotent: sending it twice gives the same result as sending it once.",
          },
          {
            question:
              "What do safe and idempotent mean for HTTP methods?",
            answer:
              "A safe method doesn't change anything on the server, like GET. An idempotent method has the same effect whether you send it once or many times, like GET, PUT and DELETE. POST isn't idempotent, so a retry can create a duplicate. That's also why a link that deletes data through GET is dangerous: browsers and crawlers can send GETs freely.",
          },
          {
            question:
              "What do the status code ranges mean?",
            answer:
              "The first digit gives the class. 1xx is informational, 2xx is success, 3xx is redirection, 4xx is a client error (the request was wrong) and 5xx is a server error (the request was fine, but the server failed). Clients and monitoring tools react to the class, so use the right one.",
          },
          {
            question:
              "When do you use 200, 201 and 204?",
            answer:
              "200 OK means the request succeeded and the response usually has a body. 201 Created means a new resource was created, typically after a POST, and it's good practice to return the new resource. 204 No Content means success with no body at all, which suits a DELETE.",
          },
          {
            question:
              "What's the difference between the redirect codes 301, 302 and 304?",
            answer:
              "301 Moved Permanently tells clients and search engines the URL has changed for good. 302 Found is a temporary redirect, and the original URL stays the right one. 304 Not Modified isn't really a redirect: it means your cached copy is still valid, so the server sends no body.",
          },
          {
            question:
              "When do you return 400, 404, 409 and 422?",
            answer:
              "400 Bad Request means the request is malformed or invalid, like broken JSON or a missing field. 404 Not Found means the resource doesn't exist. 409 Conflict means the request clashes with the current state, like signing up with an email that already exists. 422 means the format was fine but the data failed validation.",
          },
          {
            question:
              "What do 429, 500, 502 and 503 mean?",
            answer:
              "429 Too Many Requests means the client hit a rate limit. 500 Internal Server Error means something went wrong in the server's own code. 502 Bad Gateway means a proxy or gateway got a bad response from the server behind it. 503 Service Unavailable means the server is overloaded or down for maintenance, so try again later.",
          },
          {
            question:
              "Which status codes would a REST API return for a create, update, delete and not-found case?",
            answer:
              "Creating returns 201 with the new resource. A successful update returns 200 with the updated resource. A successful delete returns 204. A missing resource returns 404 and invalid input returns 400. A missing login returns 401, no permission returns 403 and an unexpected failure returns 500.",
          },
          {
            question:
              "What are HTTP headers, and which ones come up most often?",
            answer:
              "Headers are key-value pairs sent with a request or response that describe the message and control behavior. Common ones are Content-Type (format of the body), Accept (formats the client wants), Authorization (credentials), Cookie and Set-Cookie, Cache-Control, Location (for redirects), and the Access-Control-* family for CORS.",
          },
          {
            question:
              "What's the difference between the Content-Type and Accept headers?",
            answer:
              "Content-Type says what format the body of this message is in. A client sending JSON sets Content-Type: application/json so the server knows how to parse it, and the server sets it on responses too. Accept is sent by the client and lists the formats it wants back.",
          },
          {
            question:
              "How do Cache-Control and ETag work together?",
            answer:
              "Cache-Control tells the browser how long it may reuse a response, for example max-age=3600 for one hour. ETag identifies the current version of a resource. Once the cached copy expires, the browser asks if it changed, and if not the server replies 304 Not Modified with no body, which saves bandwidth.",
          },
          {
            question:
              "What's the difference between HTTP/1.1, HTTP/2 and HTTP/3?",
            answer:
              "HTTP/1.1 handles one request at a time per connection, so browsers open several. HTTP/2 sends many requests over one connection at once (multiplexing). HTTP/3 does the same over QUIC, which is faster to set up. Methods, status codes and headers work the same in all of them.",
          },
        ],
      },
      {
        slug: "apis-and-rest",
        name: "APIs and REST",
        description:
          "What an API is, REST principles, resource-based URLs, CRUD routes, statelessness, and designing predictable endpoints.",
        cards: [
          {
            question:
              "What is an API, and what is a web API?",
            answer:
              "An API (Application Programming Interface) is a defined way for one piece of software to use another without knowing its internals. A web API is a server that exposes URLs, called endpoints, which clients call over HTTP to read or change data, usually as JSON. It's the link between a front end and the back end.",
          },
          {
            question:
              "Why do web APIs usually send JSON?",
            answer:
              "JSON is a lightweight text format that's easy for people to read and that nearly every language can parse. It maps directly onto JavaScript objects and arrays, so browsers handle it with no extra libraries, and it's simpler than XML. The response should have Content-Type: application/json so clients know how to read it.",
          },
          {
            question:
              "What does REST mean, and what is a RESTful API?",
            answer:
              "REST (Representational State Transfer) is an architectural style for web APIs, not a protocol. A RESTful API organizes the interface around resources, such as users or orders, each identified by a URL, and uses standard HTTP methods to act on them. Following these conventions makes an API predictable, so a developer can guess how it works.",
          },
          {
            question:
              "What principles should a RESTful API follow?",
            answer:
              "Organize the API around resources, like users and orders, with URLs that name things, not actions. Use HTTP methods for the actions and status codes for the results. Be stateless: each request carries everything the server needs, with no session memory between requests.",
          },
          {
            question:
              "Why should REST URLs use nouns instead of verbs?",
            answer:
              "The HTTP method already says the action, so the URL should only name the resource. Use POST /orders, not /createOrder, and DELETE /orders/7, not /deleteOrder?id=7. This keeps the API small and consistent, and plural nouns like /users are the convention.",
          },
          {
            question:
              "How do CRUD operations map to REST routes?",
            answer:
              "For a users resource: GET /users lists them, GET /users/:id fetches one, POST /users creates one, PUT or PATCH /users/:id updates one, and DELETE /users/:id removes it. Every resource gets the same shape, so once you know one part of the API you can guess the rest.",
          },
          {
            question:
              "How do you model relationships between resources in URLs?",
            answer:
              "Nest the child under its parent when it only makes sense in that context: GET /users/12/orders lists one user's orders, and POST /users/12/orders creates an order for them. Keep nesting to about two levels, because deeper URLs get unwieldy. Filters can also be query parameters, like /orders?userId=12.",
          },
          {
            question:
              "What's the difference between route parameters and query parameters?",
            answer:
              "Route parameters identify a specific resource and are part of the path, like /users/42. Query parameters follow the ? and refine what you get back, like filtering, sorting or paging: /users?role=admin&page=2. If removing it changes which resource you mean, it belongs in the path.",
          },
          {
            question:
              "What does it mean for a REST API to be stateless?",
            answer:
              "The server keeps no client session state between requests. Each request must contain everything needed to handle it, such as a token, so any server instance can answer it. It doesn't mean the server stores no data: resources still live in the database. Statelessness makes scaling easier, because you can add servers without sharing sessions.",
          },
          {
            question:
              "How would you design the REST endpoints for a blog?",
            answer:
              "Use posts and comments as resources. GET /posts lists posts, GET /posts/:id gets one, POST /posts creates, PATCH /posts/:id edits and DELETE /posts/:id removes it. Comments nest under posts: GET /posts/:id/comments and POST /posts/:id/comments. Protect the write routes with authentication.",
          },
          {
            question:
              "How do you handle large lists in an API, with pagination, filtering and sorting?",
            answer:
              "Don't return the whole collection. Accept query parameters like page and limit, and cap the page size. Allow filtering and sorting the same way, like ?status=open&sort=-createdAt. For big, changing data, cursor pagination is more stable than page numbers.",
          },
          {
            question:
              "When would you pick REST, and when would you pick GraphQL?",
            answer:
              "REST is simple, works well with HTTP caching and fits CRUD-style resources, so it's my default. GraphQL has one endpoint and lets the client ask for exactly the fields it needs in one request. That helps when many different clients need different data. The trade-off is more server complexity and harder caching.",
          },
        ],
      },
      {
        slug: "authentication",
        name: "Authentication and Authorization",
        description:
          "Password hashing, sessions vs JWTs, JWT structure and expiry, refresh tokens, revocation, token storage trade-offs, password reset tokens and 401 vs 403.",
        cards: [
          {
            question:
              "What's the difference between authentication and authorization?",
            answer:
              "Authentication proves who you are, for example by logging in with a password. Authorization decides what you're allowed to do once the server knows who you are, for example whether you can delete another user's post. Authentication comes first.",
          },
          {
            question:
              "Why should you never store passwords in plain text?",
            answer:
              "If the database leaks, every user's password is exposed immediately. Because many people reuse passwords, the damage spreads to their accounts on other sites. Instead, store a salted hash made with a slow algorithm, so the original can't be recovered and stolen hashes are expensive to crack.",
          },
          {
            question:
              "What's the difference between hashing and encryption?",
            answer:
              "Encryption is two-way: with the key you can turn the ciphertext back into the original. Hashing is one-way: the output can't be reversed, and the same input always gives the same output. Use hashing for passwords, because the server only needs to check whether a new input matches. Use encryption when you need to read the data back later.",
          },
          {
            question:
              "What is salting, and why is it needed?",
            answer:
              "A salt is a random value added to each password before hashing, and it's stored next to the hash. It makes two users with the same password produce different hashes, which defeats precomputed rainbow tables and stops an attacker from cracking many accounts at once. The salt isn't secret, and bcrypt generates and stores it for you.",
          },
          {
            question:
              "Why use bcrypt instead of a fast hash like SHA-256 for passwords?",
            answer:
              "Fast hashes are designed for speed, so an attacker with a GPU can try billions of guesses per second. bcrypt is deliberately slow and has a cost factor that sets how much work each hash takes, so you can raise it as hardware gets faster. Argon2 is a modern alternative.",
          },
          {
            question:
              "What is the bcrypt cost factor, and what value would you use?",
            answer:
              "The cost factor, also called salt rounds, sets how much work bcrypt does, and each +1 doubles the time. A cost of 12 is a common default. It takes a fraction of a second per hash, which is unnoticeable for a login and painful for someone guessing at scale. Pick the highest value your login speed can tolerate.",
          },
          {
            question:
              "How do you verify a password at login if it's hashed?",
            answer:
              "You can't decrypt the stored hash, so you hash the submitted password again and compare. With bcrypt you call its compare function with the plain password and the stored hash, and it handles the salt for you. Return the same generic error for a wrong email or a wrong password, so attackers can't tell which accounts exist.",
          },
          {
            question:
              "What's the difference between session-based and token-based (JWT) authentication?",
            answer:
              "With sessions, the server stores the login data and gives the client a session ID, usually in a cookie. With JWTs, the server gives the client a signed token and stores nothing, so it scales easily. The catch is that a JWT is hard to revoke before it expires, while a session can be deleted at any time.",
          },
          {
            question:
              "Why is JWT authentication called stateless, and what's the catch?",
            answer:
              "The server doesn't keep a record of who's logged in. Everything it needs is in the signed token, so it only has to verify the signature and check the expiry. The catch is that the server can't easily invalidate a token that's already issued, so a stolen token works until it expires.",
          },
          {
            question:
              "What are the three parts of a JWT?",
            answer:
              "A JWT (JSON Web Token) has a header, a payload and a signature, joined by dots. The header names the signing algorithm. The payload holds claims, such as the user ID and an expiry time. The signature is computed from the header, the payload and a secret, and proves the token wasn't changed.",
          },
          {
            question:
              "Is a JWT encrypted? What should go in the payload?",
            answer:
              "No. A standard JWT is only signed, and anyone who has the token can decode and read the payload. The signature protects against tampering, not against reading. So put in only what you're happy for the client to see, usually the user ID, maybe a role, plus expiry. Never include passwords or secrets.",
          },
          {
            question:
              "How does JWT signing stop a client from tampering with a token?",
            answer:
              "The signature is created from the header and payload using a secret only the server knows. If a client edits the payload, say changing the user ID, the signature no longer matches, and verification fails. They can't make a new valid one without the secret. So the secret must be long, random and kept out of the code.",
          },
          {
            question:
              "How do JWT expiry times work, and how long should they be?",
            answer:
              "The exp claim holds a timestamp after which the token is invalid, and the server checks it on every request. Access tokens should be short-lived, such as 5 to 15 minutes, so a stolen one can only be abused briefly. Longer sessions are handled with refresh tokens.",
          },
          {
            question:
              "How does a client send a JWT, and what is the Bearer format?",
            answer:
              "The client puts it in the Authorization header: Authorization: Bearer <token>. Bearer means whoever holds the token gets access, so it must be sent over HTTPS only. The server verifies the signature and expiry, loads the user and returns 401 if anything fails.",
          },
          {
            question:
              "What happens when a logged-in user opens a protected route?",
            answer:
              "The client sends the token with the request. Middleware on the server verifies the signature and expiry, and checks that the user still exists. If it passes, the user is attached to the request and it goes on to the handler, which can then check things like role. If any check fails, the server returns 401 and the handler never runs.",
          },
          {
            question:
              "Where should the client store a JWT?",
            answer:
              "There's a trade-off. localStorage is easy, but any script on the page can read it, so one XSS hole leaks the token. An HttpOnly cookie can't be read by JavaScript, which protects against that, but the browser sends it automatically, so you need CSRF protection like SameSite. I prefer an HttpOnly, Secure, SameSite cookie.",
          },
          {
            question:
              "What is a refresh token, and why use one?",
            answer:
              "A refresh token is a long-lived credential used only to get new access tokens. The access token lives for minutes, so a leak does limited harm, while the user stays logged in for days without re-entering their password. The server keeps refresh tokens in a database, so it can revoke them.",
          },
          {
            question:
              "How can you revoke a JWT before it expires?",
            answer:
              "Because the server doesn't store JWTs, you have to add some state. A common option is a denylist of revoked token IDs that's checked on each request. Another is storing a token version or password-changed time per user and comparing it. Short access tokens plus revocable refresh tokens are the usual compromise.",
          },
          {
            question:
              "What's the difference between a 401 and a 403 response?",
            answer:
              "401 Unauthorized really means unauthenticated: the request has no valid credentials, such as a missing or expired token, so the server doesn't know who you are. Logging in can fix it. 403 Forbidden means the server knows who you are but you aren't allowed to do this, such as a regular user calling an admin route.",
          },
          {
            question:
              "How should a password reset flow work?",
            answer:
              "The user asks for a reset with their email. The server creates a long random token, stores only its hash with a short expiry, and emails a link containing it. When the user sets a new password, the server checks the token, saves the new password hash and deletes the token.",
          },
          {
            question:
              "Why hash reset tokens in the database, and why is SHA-256 enough for them?",
            answer:
              "A reset token works like a temporary password, so if the database leaks with plain-text tokens, an attacker can take over accounts. Hashing means a leak gives only hashes. Unlike passwords, the tokens are long random values that can't be guessed, so a fast hash like SHA-256 is fine and bcrypt isn't needed.",
          },
        ],
      },
      {
        slug: "cookies-and-cors",
        name: "Cookies, Same-Origin Policy and CORS",
        description:
          "How cookies work and what their flags do, the same-origin policy, and how CORS, preflight requests and credentials work.",
        cards: [
          {
            question:
              "What is a cookie, and how does it get from the server to the browser and back?",
            answer:
              "A cookie is a small piece of data that a server asks the browser to store. The server sends a Set-Cookie response header, and the browser then sends the cookie back in a Cookie header on later requests to that site. Cookies are how stateless HTTP remembers things like a session ID, login or preference.",
          },
          {
            question:
              "What does the HttpOnly flag do?",
            answer:
              "HttpOnly makes the cookie invisible to JavaScript: document.cookie can't read it, though the browser still sends it with requests. That stops an XSS attack from stealing the value, so it should be set on session and auth cookies. It doesn't protect against CSRF.",
          },
          {
            question:
              "What does the Secure flag do?",
            answer:
              "Secure tells the browser to send the cookie only over HTTPS, never over plain HTTP. Without it, the cookie could be read by anyone on the network if the user visits an http:// URL. Auth cookies should always have it in production.",
          },
          {
            question:
              "What does the SameSite attribute do?",
            answer:
              "SameSite controls whether the browser sends a cookie on cross-site requests. Strict never sends it cross-site. Lax sends it only when the user clicks a link to your site, and it's the modern default. None sends it everywhere and requires Secure. Lax or Strict is the main defense against CSRF.",
          },
          {
            question:
              "What's the difference between the Expires and Max-Age cookie attributes?",
            answer:
              "Both say when the cookie is deleted. Expires is an absolute date, and Max-Age is the number of seconds from now. A cookie with neither is a session cookie and is deleted when the browser closes. The server can't delete a cookie itself, so it overwrites it with one that has already expired.",
          },
          {
            question:
              "How do Domain and Path scope a cookie?",
            answer:
              "Path limits the cookie to URLs under that path, with / meaning the whole site. If you set no Domain, the cookie goes only to the exact host that set it. Setting Domain=example.com also shares it with every subdomain, which widens the exposure, so leave it off unless you need that.",
          },
          {
            question:
              "How do you log a user out when you use cookies?",
            answer:
              "Clear the cookie by sending a Set-Cookie with the same name and an expiry in the past. If it's a server session, also delete the session record on the server. With a JWT in a cookie, clearing the cookie only removes it from that browser, and the token stays valid until it expires.",
          },
          {
            question:
              "What is the same-origin policy?",
            answer:
              "It's a browser security rule that stops a page from reading data from a different origin. An origin is the combination of scheme, host and port, so https://a.com, http://a.com and https://a.com:8080 are all different origins. Without it, any website you visit could use your logged-in session to read your email or bank account.",
          },
          {
            question:
              "What is CORS, and why do you need it?",
            answer:
              "CORS (Cross-Origin Resource Sharing) is how a server tells browsers which other origins may read its responses. You need it when a front end on one origin, like localhost:3000, calls an API on another. The server opts in with headers such as Access-Control-Allow-Origin. Only browsers enforce it, not tools like curl.",
          },
          {
            question:
              "What is a preflight request?",
            answer:
              "For risky requests, the browser first sends an OPTIONS request asking if the real one is allowed. The server answers with Access-Control-Allow-* headers, and only then does the browser send the real request. PUT, DELETE, a custom header like Authorization, or a JSON Content-Type can trigger it.",
          },
          {
            question:
              "How do you send cookies in a cross-origin request?",
            answer:
              "Both sides must opt in. The client sets credentials: 'include' on fetch. The server must respond with Access-Control-Allow-Credentials: true and an explicit Access-Control-Allow-Origin naming the origin, because the wildcard * isn't allowed with credentials. The cookie also needs SameSite=None with Secure for a cross-site request.",
          },
          {
            question:
              "You get a CORS error in the console. How do you debug it?",
            answer:
              "The browser blocks the response, so the request usually reached the server, and the fix is on the server. It must send the right Access-Control-Allow-Origin header and answer preflight OPTIONS requests. Check the Network tab for the OPTIONS request. Common mistakes are a wrong origin or using * with credentials.",
          },
          {
            question:
              "Does CORS protect your API from attackers?",
            answer:
              "No. CORS only controls what a browser lets JavaScript on other sites read. Anyone can call your API with curl or a script, and a simple cross-site request like a form POST is still sent even if the response is blocked. You still need authentication, authorization and CSRF protection.",
          },
        ],
      },
      {
        slug: "web-security",
        name: "Web Security",
        description:
          "Common web attacks and their defenses: XSS, CSRF, injection (SQL and NoSQL), brute force, rate limiting, DoS, ReDoS, parameter pollution and security headers.",
        cards: [
          {
            question:
              "What is cross-site scripting (XSS), and what are its types?",
            answer:
              "XSS is when an attacker gets their JavaScript to run in another user's browser on your site, so it can steal data and act as the user. In stored XSS, the script is saved on the server, like in a comment. In reflected XSS, it comes from a URL and is echoed back. DOM-based XSS comes from client-side code inserting untrusted input unsafely.",
          },
          {
            question:
              "How do you prevent XSS?",
            answer:
              "Treat all user input as data, and escape it when you output it. Modern frameworks like React escape by default, so avoid raw-HTML escape hatches such as innerHTML and dangerouslySetInnerHTML, and sanitize with a library like DOMPurify if you must render HTML. Also add a Content-Security-Policy header and set HttpOnly on session cookies.",
          },
          {
            question:
              "What is cross-site request forgery (CSRF)?",
            answer:
              "CSRF tricks a logged-in user's browser into sending an unwanted request to a site they're authenticated on. Because the browser attaches cookies automatically, a hidden form on a malicious page that POSTs to your bank looks like a real request. The attacker can trigger actions, like transferring money, but can't read the response.",
          },
          {
            question:
              "How do you defend against CSRF?",
            answer:
              "Set SameSite=Lax or Strict on cookies, which stops browsers from sending them on cross-site requests. For stronger protection, use CSRF tokens: a random value the server puts in the page and expects back in a form field or header, which an attacker's site can't read. Also never change state with GET requests.",
          },
          {
            question:
              "What is SQL injection, and how do you prevent it?",
            answer:
              "SQL injection happens when user input is concatenated into a SQL string, so the input runs as SQL. An input like ' OR '1'='1 can bypass a login. Prevent it with parameterized queries (prepared statements), where the database receives the query and the values separately and never treats a value as code. ORMs do this by default.",
          },
          {
            question:
              "What is NoSQL injection?",
            answer:
              "It's injection against databases like MongoDB, where the attacker sends query operators instead of plain values. If a login passes the request body straight into a query, sending {\"password\": {\"$gt\": \"\"}} can match any user without knowing the password. Defend by validating that input is the expected type, like a string and not an object.",
          },
          {
            question:
              "What is a brute force attack, and how do you defend against it?",
            answer:
              "Brute force means trying huge numbers of passwords against an account until one works. Defend with rate limiting, temporary lockouts, a slow password hash such as bcrypt, strong password rules and multi-factor authentication. Responses should stay the same whether the user or the password was wrong.",
          },
          {
            question:
              "What is rate limiting, and how does it work?",
            answer:
              "Rate limiting caps how many requests a client can make in a time window, for example 100 per hour per IP, and returns 429 Too Many Requests beyond that. Apply stricter limits to sensitive routes like login. It reduces brute force, scraping and some denial-of-service traffic.",
          },
          {
            question:
              "What is a denial-of-service (DoS) attack, and how do you reduce the risk?",
            answer:
              "A DoS attack tries to make a service unavailable by overwhelming it with requests or by sending requests that are very costly to handle. When it comes from many machines it's a DDoS. Mitigations include rate limiting, limits on request size, timeouts, pagination limits, caching and a CDN or a cloud provider's DDoS protection in front.",
          },
          {
            question:
              "What is a ReDoS attack, or an \"evil regex\"?",
            answer:
              "Regular expression denial of service happens when a badly written regex, like (a+)+$, takes extremely long on certain inputs. One crafted string can lock up a single-threaded server like Node. Avoid nested repeats in patterns, never use user-controlled patterns, and limit the input length.",
          },
          {
            question:
              "What is HTTP parameter pollution?",
            answer:
              "It's sending the same parameter more than once, like ?sort=price&sort=name, to confuse code that expects a single value. Many frameworks turn repeats into an array, so code that expects a string might crash or skip a validation check. Defend by validating types and taking only the value you expect.",
          },
          {
            question:
              "What's the difference between validating and sanitizing input?",
            answer:
              "Validation checks that input matches what you expect (type, length, format) and rejects it if not. Sanitizing cleans the input, like removing dangerous characters or HTML. Do both on the server, because client-side checks can be bypassed. Escaping on output and parameterized queries are still needed.",
          },
          {
            question:
              "What are security headers, and which ones matter most?",
            answer:
              "They're response headers that tell the browser to apply protections. Strict-Transport-Security forces HTTPS. Content-Security-Policy restricts where scripts can load from, which limits XSS damage. X-Frame-Options blocks clickjacking, where your site is hidden in a frame on a malicious page. Middleware can set sensible defaults.",
          },
          {
            question:
              "How do you avoid leaking information in error responses and login flows?",
            answer:
              "Don't send stack traces, SQL errors or file paths to clients, since they tell attackers how the system works. Log the details on the server and return a generic message. For login and password reset, respond the same whether or not the account exists, so attackers can't find out which emails are registered.",
          },
        ],
      },
    ],
  },
  {
    slug: "workflow-and-testing",
    name: "Tooling, Workflow and Testing",
    description:
      "Code quality and build tooling (ESLint, Prettier, bundlers, tree-shaking), GitHub Actions, browser debugging and Lighthouse, and testing from the pyramid to React Testing Library.",
    sets: [
      {
        slug: "code-quality-build-tools-and-debugging",
        name: "Code Quality, Build Tools and Debugging",
        description:
          "Linting and formatting with ESLint and Prettier, bundlers, builds, tree-shaking and source maps, a basic GitHub Actions workflow, browser debugging and Lighthouse.",
        cards: [
          {
            question:
              "What is ESLint, and why is it valuable in a project?",
            answer:
              "ESLint is a linter: it reads your code without running it to find bugs and enforce rules. It catches things like unused variables, undefined references and, with the React hooks plugin, missing useEffect dependencies. It finds problems before runtime, keeps a team's code consistent, and shows feedback in the editor as you type.",
          },
          {
            question:
              "What's the difference between a linter like ESLint and a formatter like Prettier?",
            answer:
              "A linter finds code quality problems and possible bugs, like an unused variable. A formatter only changes appearance: indentation, quotes, semicolons and line length, so the whole team uses one style. Teams usually run both, and add eslint-config-prettier so ESLint's style rules don't clash with Prettier.",
          },
          {
            question:
              "Why shouldn't you routinely suppress linter warnings with disable comments?",
            answer:
              "Lint rules exist because they catch real bugs or enforce team standards, and a disable comment hides the problem instead of fixing it. Do it only for a justified exception: disable one line, name the rule, and add a comment saying why. For example, silencing exhaustive-deps usually hides a stale closure bug.",
          },
          {
            question:
              "How do you make sure lint and formatting checks actually run on every change?",
            answer:
              "Use layers. The editor shows feedback and formats on save. A pre-commit hook (Husky with lint-staged) checks the staged files. But hooks can be skipped with git commit --no-verify, so the real enforcement is a CI job that runs lint and the format check on every pull request and blocks the merge if it fails.",
          },
          {
            question:
              "What does a JavaScript bundler like Vite or webpack do?",
            answer:
              "A bundler starts at an entry file, follows every import, and combines your modules and assets into a few optimized files for the browser. It can also convert TypeScript and JSX and minify the code. That means fewer requests and smaller downloads.",
          },
          {
            question:
              "What's the difference between a development build and a production build?",
            answer:
              "A development build is for developers: readable code, hot reloading, detailed errors and source maps. A production build is for users: the code is minified and unused code is removed, so it's smaller and faster. Measure performance on the production build, not the dev server.",
          },
          {
            question:
              "What is tree-shaking, and how does it affect bundle size?",
            answer:
              "Tree-shaking is when the bundler removes code that is exported but never imported, so it doesn't end up in the final bundle. It works best with ES modules, because import and export can be analyzed without running the code. It still helps to import only what you need, like import { debounce } from 'lodash-es' instead of all of lodash.",
          },
          {
            question:
              "What is a source map, and why do production builds ship them?",
            answer:
              "A source map maps minified code back to your original files and line numbers. Without one, a production error points at line 1 of a minified file. With one, DevTools and error trackers like Sentry show the real file and function, so you can debug.",
          },
          {
            question:
              "How would you set up a basic GitHub Actions workflow for a Node.js project?",
            answer:
              "GitHub Actions is GitHub's built-in CI/CD. You add a YAML file in .github/workflows/ that runs on push and pull_request. The job checks out the code, sets up Node, runs npm ci, then lint, test and build. If any step fails, the pull request shows a red check. Secrets go in the repository settings, never in the code.",
          },
          {
            question:
              "How do you debug a JavaScript runtime error in the browser?",
            answer:
              "Start in the Console: read the error message and stack trace, which point to the file and line. Then set a breakpoint in the Sources panel and step through, checking variables and the call stack. If an API call is involved, check the Network tab for the status code and response. console.log is fine for quick checks, but remove it afterwards.",
          },
          {
            question:
              "What is Lighthouse, and how do you use it?",
            answer:
              "Lighthouse is an auditing tool that scores a page from 0 to 100 for Performance, Accessibility, Best Practices and SEO, and lists specific fixes, like compressing images or adding alt text. You run it from the Lighthouse tab in Chrome DevTools, ideally on a production build in an incognito window so extensions don't skew the result.",
          },
        ],
      },
      {
        slug: "testing",
        name: "Testing",
        description:
          "Test types and the testing pyramid, unit vs integration vs end-to-end, writing good tests, mocking, coverage, and testing React components with React Testing Library.",
        cards: [
          {
            question:
              "What's the difference between unit, integration and end-to-end tests?",
            answer:
              "A unit test checks one small piece, like a function, in isolation. It's fast and pinpoints what broke. An integration test checks several real pieces working together, like a component with its API calls. An end-to-end test drives the whole app in a real browser. It gives the most confidence but is the slowest.",
          },
          {
            question:
              "What kinds of tests are used in frontend development, and how many of each should you write?",
            answer:
              "Static analysis (linting, TypeScript) catches errors without running code. Then unit tests, component tests with React Testing Library, and a few end-to-end tests with Playwright or Cypress. The testing pyramid says many unit tests and few E2E tests. Many frontend teams favor integration tests, since they give the best confidence for the cost.",
          },
          {
            question:
              "How do you write a good unit test, and what should one test verify?",
            answer:
              "A test should verify one behavior and fail for one reason. Structure it as arrange, act, assert: set up the input, call the code, check the result. Name it after the behavior, like returns 0 for an empty cart. Test the public output, not internal steps, cover edge cases like empty input and errors, and keep tests independent of each other.",
          },
          {
            question:
              "What is mocking in tests, and what's the difference between a mock, a stub and a fake?",
            answer:
              "Mocking replaces a real dependency, like a network call or the database, with a controlled stand-in so a test is fast and repeatable. A stub returns canned answers, a mock also records how it was called, and a fake is a simple working version, like an in-memory database. Don't over-mock, or the test only checks the mocks.",
          },
          {
            question:
              "What is React Testing Library, and what philosophy guides it?",
            answer:
              "React Testing Library tests components the way a user uses them. Its principle is that the more your tests resemble real usage, the more confidence they give. So you test what the user sees and does, like text and buttons, not internal state. That keeps tests passing when you refactor the internals.",
          },
          {
            question:
              "How do you write a basic test for a React component with React Testing Library?",
            answer:
              "Render the component, find elements the way a user would, interact, then assert on what's visible: render(<Counter />); await userEvent.click(screen.getByRole('button', { name: /increment/i })); expect(screen.getByText('Count: 1')).toBeInTheDocument(). Await user-event calls, and don't assert on component state.",
          },
          {
            question:
              "Which RTL queries should you prefer, and how do you test things that appear asynchronously?",
            answer:
              "Prefer getByRole first, then getByLabelText and getByText, and getByTestId only as a last resort. getBy throws if nothing matches, while queryBy returns null, so use queryBy to check something is absent. For content that appears later, use findBy or waitFor, like await screen.findByText('Saved').",
          },
          {
            question:
              "What does test coverage measure, and what are its limits?",
            answer:
              "Coverage measures how much of your code runs during tests, as a percentage of lines or branches. Low coverage shows untested areas. But high coverage doesn't mean good tests, since a test can run a line without checking anything useful. I use it to find gaps, not as proof of quality.",
          },
        ],
      },
      {
        slug: "testing-react-apps-and-express-apis",
        name: "Testing React Apps and Express APIs",
        description:
          "Hands-on testing for a full-stack JavaScript app: API tests with Supertest and a test database, forms, data fetching, providers, hooks, timers, flaky tests, TDD, snapshots and accessibility checks.",
        cards: [
          {
            question:
              "How do you test an Express API endpoint?",
            answer:
              "Use Supertest, which sends HTTP requests to your Express app without starting a server: const res = await request(app).post(\"/api/users\").send({ email: \"a@b.com\" }); expect(res.status).toBe(201). Test the failures too, like invalid input, missing auth and a missing record.",
          },
          {
            question:
              "How do you keep API tests that use a database reliable?",
            answer:
              "Run them against a separate test database, never development or production, chosen with an environment variable like DATABASE_URL. Reset the data between tests, by truncating tables in a beforeEach or rolling back a transaction, and create the rows each test needs inside that test. That way tests don't depend on each other or on their order.",
          },
          {
            question:
              "How do you test a React component that fetches data?",
            answer:
              "Don't call the real API. Mock fetch (vi.spyOn(globalThis, \"fetch\")) or, more realistically, use Mock Service Worker, which intercepts requests and returns the responses you define. Then test the three states the user sees: a loading indicator, the data after it arrives (await screen.findByText(\"Ana\")), and an error message when the request fails.",
          },
          {
            question:
              "How do you test a form with React Testing Library?",
            answer:
              "Fill it in like a user: await user.type(screen.getByLabelText(/email/i), \"a@b.com\"); await user.click(screen.getByRole(\"button\", { name: /sign up/i })). Then assert that onSubmit was called with the right values, or that a validation message appears. Finding fields by label also checks they're labeled properly.",
          },
          {
            question:
              "How do you test a component that needs a router, context or other providers?",
            answer:
              "Render it inside the same providers it has in the app, such as a MemoryRouter with initialEntries set to the URL you want, plus your AuthProvider. To avoid repeating that, write a custom render helper like renderWithProviders(ui) that wraps the component. Then you can test cases like a protected page redirecting to login when there's no user.",
          },
          {
            question:
              "How do you test a custom hook?",
            answer:
              "If the hook is used by one component, testing that component is often enough. To test the hook directly, use renderHook: const { result } = renderHook(() => useCounter(0)); act(() => result.current.increment()); expect(result.current.count).toBe(1). Wrap state updates in act, and pass a wrapper option if the hook needs a provider.",
          },
          {
            question:
              "How do you test code that uses timers or the current date?",
            answer:
              "Use fake timers so the test doesn't actually wait: vi.useFakeTimers(), then vi.advanceTimersByTime(500) to fast-forward a debounce or timeout, and vi.useRealTimers() afterwards. For dates, vi.setSystemTime(new Date(\"2026-01-15\")) makes the current date fixed, so the result is the same every time.",
          },
          {
            question:
              "What should you avoid testing?",
            answer:
              "Implementation details, like internal state or private functions, because those tests break on a refactor even though nothing changed for the user. Also skip third-party code, which the library already tests, and trivial code with no logic. Focus on behavior that would hurt if it broke: business rules, edge cases and error handling.",
          },
          {
            question:
              "Why are some tests flaky, and how do you fix them?",
            answer:
              "A flaky test passes or fails without the code changing. Common causes are tests that share state or depend on order, real network calls or time, and missing awaits, like getBy instead of findBy for something that appears later. Fix the cause by resetting state, mocking, and awaiting properly, not by adding retries.",
          },
          {
            question:
              "What is test-driven development, and do you use it?",
            answer:
              "TDD means writing a failing test first, then the simplest code that makes it pass, then refactoring: red, green, refactor. An honest junior answer: I don't always work test-first, but I find it useful for pure logic and bug fixes, where I first write a test that reproduces the bug.",
          },
          {
            question:
              "What are snapshot tests, and when are they useful?",
            answer:
              "A snapshot test saves the rendered output to a file, then fails whenever later output differs: expect(container).toMatchSnapshot(). They're quick to write, but big snapshots get approved without being read and break on harmless changes. They suit small, stable outputs. For components, specific assertions are usually better.",
          },
          {
            question:
              "How can your tests catch accessibility problems?",
            answer:
              "Querying with getByRole and getByLabelText already fails when a button has no accessible name or an input has no label. Tools like jest-axe or vitest-axe also scan a rendered component for common problems. Automated checks find only part of them, so manual keyboard and screen reader checks are still needed.",
          },
        ],
      },
    ],
  },
];
