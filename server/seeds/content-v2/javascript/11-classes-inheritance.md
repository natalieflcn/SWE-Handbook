# Set: Classes & Inheritance
Description: ES6 classes in depth: how they relate to prototypes, getters and setters, static members, public and private fields, inheritance with extends and super, and method chaining.

Q: What are ES6 classes, and how do they relate to prototypes?
A: Classes are cleaner syntax over JavaScript's prototype system, not a new inheritance model. A class creates a constructor function, and the methods in its body go on the prototype. Instances still share methods through the prototype chain.

Q: How do classes differ from constructor functions?
A: Classes must be called with new, or they throw an error. They always run in strict mode, and they support extends, super and private fields. They're also not usable before their declaration, unlike function declarations.

Q: Are classes hoisted?
A: Class declarations are hoisted but not initialized, like let and const, so using a class before its declaration throws a ReferenceError. That's different from function declarations, which can be called before they appear. Class expressions, like const Person = class {}, follow the rules of the variable holding them.

Q: What are getters and setters?
A: Getters and setters are methods that look like properties. A getter, get fullName() {}, runs when the property is read, useful for computed values. A setter, set email(value) {}, runs on assignment, useful for validating input. Store the real value under another name, like #email, or the setter calls itself forever.

Q: What is a static method?
A: A static method belongs to the class itself, not its instances, so you call it on the class, like Array.from() or User.fromJSON(data). It's defined with the static keyword and used for helpers and factory methods that don't need a particular instance.

Q: What are public and private class fields?
A: Fields are properties declared at the top of a class body, like count = 0;. Public fields are created on each instance. Private fields start with #, like #balance = 0, and can only be used inside the class; using one outside is a syntax error.

Q: How do you get real privacy in a JavaScript class, and how was it done before private fields?
A: Since ES2022, the # prefix creates truly private fields and methods. Before that, developers used a leading underscore like _balance, which was only a convention and still accessible. Real privacy needed closures that kept data in variables inside the constructor.

Q: How do you implement inheritance with classes?
A: Use extends to set up the prototype chain: class Student extends Person. In the child's constructor, call super(...) with the parent's arguments before using this. If the child doesn't need its own constructor, you can leave it out, and the parent's constructor is called automatically with the same arguments.

Q: Why must you call super() before using this in a child class's constructor?
A: In a derived class, the parent's constructor is what creates and initializes the object. Until super() runs, this doesn't exist yet, so accessing it throws a ReferenceError. Calling super first also sets up the parent's properties, so the child can build on them.

Q: How do you override a parent method and still use the parent's version?
A: Define a method with the same name in the child class, and it's found first on the prototype chain. To extend the parent's behavior instead of replacing it, call super.methodName() inside it, then add your own code.

Q: What does instanceof check?
A: obj instanceof Class returns true if Class.prototype appears anywhere in obj's prototype chain. So a Student instance is an instanceof Student, Person and Object.

Q: How do you keep this correct when passing a class method as an event handler?
A: Passed as an event handler, the method loses its this. Fix it by binding it in the constructor, this.handleClick = this.handleClick.bind(this), or by defining it as an arrow function class field, handleClick = () => {}, which always uses the instance.

Q: What is method chaining in a class, and how do you enable it?
A: Method chaining calls several methods on the same object in one expression, like account.deposit(100).withdraw(30). To enable it, each method returns this. It's common in builder patterns and query builders.

Q: What is composition, and why is it often preferred over inheritance?
A: Composition builds objects from smaller, independent pieces of behavior instead of inheriting from a parent class. Inheritance creates tight coupling, and deep hierarchies get hard to change. With composition, each object gets only the behaviors it needs, like separate canFly and canSwim helpers. React works this way.
