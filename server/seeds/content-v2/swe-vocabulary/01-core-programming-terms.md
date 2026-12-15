# Set: Core Programming and Tooling Terms
Description: Plain-English definitions of everyday developer terms: tools, frameworks, data, caching and the code design ideas behind clean, maintainable code.

Q: What does syntax mean in programming?
A: Syntax is the set of rules for how code must be written in a language, like where brackets, semicolons and keywords go. Break the rules and the program won't run, usually with a syntax error. Syntax is different from logic: code can have perfect syntax and still do the wrong thing.

Q: What is a CLI, and how is it different from a GUI?
A: A command line interface lets you control the computer by typing commands instead of clicking. The terminal is the window where you type them. Developers use it to run scripts, install packages, use Git and start servers, because commands are fast and easy to automate.

Q: What's the difference between a code editor and an IDE?
A: An editor is a lightweight tool for writing code with features like syntax highlighting. An IDE bundles more into one place: debugger, build tools, refactoring and often a terminal and version control. VS Code is technically an editor, but with extensions it works much like an IDE.

Q: In plain terms, what is version control, and why do teams use Git?
A: Version control records every change to your code, so you can see who changed what, compare versions and go back if something breaks. Git is the most common tool. It keeps snapshots of the project, and every developer has the full history locally, which makes branching and teamwork easy.

Q: In plain terms, what is a database?
A: A database is an organized place to store data so it lasts after the program stops and can be searched quickly. Relational (SQL) databases store data in tables with relationships, like PostgreSQL. Non-relational (NoSQL) databases use other shapes, like documents in MongoDB. A user account list is a typical example.

Q: What's the difference between a framework and a library?
A: The difference is who is in control. You call a library when you need it, like a utility for dates. A framework calls your code and sets the structure you fill in, called inversion of control. Express and Angular are frameworks. React calls itself a library, though it's often used like a framework.

Q: What is a domain name, and how does it relate to a website?
A: A domain name is the readable address of a site, like example.com, which you register and renew with a registrar. It points through DNS to the server's IP address where the site is hosted. A domain is not hosting: you can change where the site is hosted without changing the domain.

Q: In plain terms, what is a cache, and what are some examples?
A: A cache keeps a copy of data in a faster or closer place, so the system can skip repeating slow work. Examples: the browser caching images, a CDN caching files near users, a server holding query results in memory or Redis. The trade-off is that cached data can go stale and needs a way to refresh.

Q: What is an algorithm, and how do we compare them?
A: An algorithm is a step-by-step procedure for solving a problem, like searching a list, sorting it or finding duplicates. Two algorithms can give the same answer but differ in speed and memory use. We compare them with Big O notation, which describes how the work grows as the input grows.

Q: What is a data structure, and why does the choice matter?
A: A data structure is a way of organizing data in memory, like an array, hash map, set, stack, queue or tree. The choice affects speed. Looking up a value in a hash map is fast, while searching an unsorted array means checking items one by one. Pick the one that fits how you use the data.

Q: What is separation of concerns?
A: It means each part of the code does one job and doesn't mix responsibilities. For example, keep UI code separate from data fetching, and routes separate from business logic. This makes code easier to test, change and reuse, because a change in one place doesn't break unrelated parts.

Q: What does modular code mean, and why is it good?
A: Modular code is split into small, self-contained pieces, like functions, modules or components, each with clear inputs and outputs. It is easier to read, test and reuse than one giant file. If a bug appears, you know which small piece to check, and you can swap a piece without rewriting everything.

Q: What does DRY mean, and when can it go too far?
A: DRY stands for Don't Repeat Yourself: when the same logic appears in several places, pull it into one function or module, so a fix only happens once. It goes too far when you merge code that only looks alike but changes for different reasons. A little duplication can beat a confusing shared abstraction.

Q: What is an edge case, and how do you find them?
A: An edge case is an unusual input or situation at the limits of what your code expects, like an empty list, a null value, zero, a very long string or two users acting at once. Find them by asking what could be missing, empty, huge or invalid, then test those cases on purpose.

Q: What does scalability mean?
A: Scalability is how well a system keeps working as load grows, such as more users or more data. You can scale up by using a bigger machine or scale out by adding more machines. Good scalable design avoids a single bottleneck, like one server or one slow database query, that everything depends on.
