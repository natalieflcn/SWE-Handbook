# Set: OOP Principles & Prototypes
Description: The four principles of object-oriented programming and how JavaScript implements objects through prototypes, constructor functions and the prototype chain.

Q: What is object-oriented programming?
A: OOP organizes code around objects, which bundle data (properties) with the behavior that works on it (methods). Objects can model things like a user or a bank account. It keeps code organized and reusable as it grows.

Q: What are the four principles of OOP?
A: Abstraction: hide complex details and expose only what's needed. Encapsulation: keep internal state private and change it only through methods. Inheritance: a child class reuses a parent's properties and methods. Polymorphism: different classes respond to the same method call in their own way.

Q: What is abstraction?
A: Abstraction means hiding implementation details behind a simple interface, so you can use something without knowing how it works. You call fetch without knowing how the browser does it. A good class exposes a few clear methods and hides the logic behind them.

Q: What is encapsulation, and why does it matter?
A: Encapsulation keeps an object's internal data private and exposes a public interface for working with it. Outside code can't put the object into an invalid state, and you can change the internals later without breaking users. In JavaScript classes, # makes a field private.

Q: What is inheritance?
A: Inheritance lets a child class reuse the properties and methods of a parent class and add its own. For example, Student extends Person and adds a course. It keeps code DRY, but deep chains get rigid, so many developers prefer composition.

Q: What is polymorphism?
A: Polymorphism means different objects respond to the same method call in their own way. For example, Animal has speak(), and Dog and Cat each implement it differently. Code that calls animal.speak() works with any of them.

Q: How do classical and prototypal inheritance differ?
A: In classical OOP, like Java, classes are blueprints and objects are copies built from them. In JavaScript, objects link to a prototype object and look things up on it when they don't have them. Methods are shared, not copied, and ES6 classes are syntax on top of this.

Q: How does prototypal inheritance work in JavaScript?
A: Every object has a link to another object, its prototype. When you access a property, JavaScript checks the object, then its prototype, then that one's prototype, until it finds it or reaches null. That's why every array can call map: it lives on Array.prototype.

Q: What is the prototype chain?
A: The prototype chain is the series of links from an object to its prototype, then that prototype's prototype, and so on. For an array it goes array, then Array.prototype, then Object.prototype, then null. Property lookups walk up this chain.

Q: What's the difference between prototype and __proto__?
A: prototype is a property on constructor functions and classes: it's the object that instances created with new will use as their prototype. __proto__ is on every object and points to its actual prototype. So [].__proto__ === Array.prototype. __proto__ is legacy; use Object.getPrototypeOf.

Q: What is an own property, and how do you check for one?
A: An own property is defined directly on an object, not inherited through its prototype. Object.hasOwn(obj, 'key') returns true only for own properties, while the in operator also returns true for inherited ones.

Q: What are the ways to create objects that share a prototype?
A: There are three. Constructor functions called with new, with methods on the prototype. ES6 classes, which do the same with cleaner syntax and are the modern standard. And Object.create(proto), which makes an object with a given prototype directly.

Q: What is a constructor function?
A: A constructor function is a regular function called with new to create objects. By convention its name is capitalized, like function Person(name) { this.name = name; }. Inside it, this is the new object, and shared methods go on Person.prototype.

Q: What happens when you call a function with new?
A: Four steps. A new empty object is created. Its prototype is set to the constructor's prototype property. The constructor runs with this pointing to the new object. Then the new object is returned automatically.

Q: Why put methods on the prototype instead of inside the constructor?
A: A method defined inside the constructor, like this.greet = function () {}, creates a new copy of the function for every instance, which wastes memory. A method on the prototype exists once and is shared by all instances. Class methods go on the prototype automatically.

Q: How does Object.create work, and when would you use it?
A: Object.create(proto) creates a new object whose prototype is proto, without a constructor or new. It gives you direct control over inheritance. Object.create(null) makes an object with no prototype at all, useful as a clean dictionary.

Q: How do you implement inheritance with constructor functions?
A: In the child constructor, call the parent with the child's this: Parent.call(this, name). Then link the prototypes: Child.prototype = Object.create(Parent.prototype). Classes with extends and super do all of this for you.

Q: Why is extending built-in prototypes like Array.prototype discouraged?
A: Adding methods to a built-in prototype affects every array or object in the program, including libraries. If JavaScript later adds a method with the same name but different behavior, things can break. Write a standalone utility function instead.

Q: Why do objects lose their methods when stored as JSON, for example in localStorage?
A: JSON only stores plain data, so methods are lost when you stringify. When you parse it back, you get plain objects, not instances of your class. To fix this, recreate the instances after loading, for example by passing the parsed data to the class constructor.
