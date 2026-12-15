# Set: Tailwind CSS
Description: Utility-first styling with Tailwind in a React project: how it works, setup in v4, responsive and state variants, layout utilities, reuse and dynamic classes.

Q: What is Tailwind CSS, and what are its trade-offs?
A: Tailwind is a utility-first CSS framework: you style elements with small classes like flex, p-4 and text-center right in the markup. Pros: fast to build, consistent design, and only the CSS you use ships. Cons: long class lists in JSX and a learning curve.

Q: How do you set up Tailwind in a Vite project?
A: In Tailwind v4, install tailwindcss and the @tailwindcss/vite plugin, add the plugin to vite.config, and put @import "tailwindcss"; in your main CSS file. There's no config file or init step needed, and it finds your files automatically.

Q: How does Tailwind end up with a small CSS file?
A: Tailwind scans your source files for class names and generates CSS only for the utilities it finds, so unused classes aren't in the production build. The catch is that it only finds complete class names written as plain strings in your code. That has consequences for building class names dynamically.

Q: Why can't you build Tailwind class names dynamically with string concatenation?
A: Because Tailwind finds classes by scanning your source as text. With className={`bg-${color}-500`}, the full class bg-red-500 never appears, so no CSS is generated. Write complete class names, for example in an object: { primary: 'bg-blue-500', danger: 'bg-red-500' }[variant].

Q: How do you do responsive design in Tailwind?
A: Tailwind is mobile-first: unprefixed utilities apply at all sizes, and breakpoint prefixes such as sm:, md: and lg: apply from that width and up. So class="w-full md:w-1/2" is full width on small screens and half width from md up. Choose breakpoints where your layout breaks, not for specific devices, and design the small layout first.

Q: How do you style hover, focus and other states in Tailwind?
A: Prefix the utility with a variant: hover:bg-blue-600, focus:ring-2, disabled:opacity-50. Variants can stack with breakpoints, like md:hover:underline. For dark mode use dark:. This replaces hand-written pseudo-class CSS.

Q: How do Tailwind's spacing and sizing utilities work?
A: They use a spacing scale: p-4 is 1rem of padding by default, with variants for sides like pt-2 and px-4. Margin works the same with m-. Between children, use gap-* on flex or grid containers.

Q: What are Tailwind's border-x and border-y utilities, and how do you center things?
A: border-x sets the left and right borders, and border-y sets the top and bottom. To center a block horizontally use mx-auto with a set width. To center content in a flex container use flex with justify-center and items-center.

Q: How do you build flex and grid layouts in Tailwind?
A: Add flex to the container and control it with flex-row or flex-col, justify-* for the main axis, items-* for the cross axis and gap-*. For grids, use grid with grid-cols-3 and gap-*, and col-span-* on children.

Q: What are arbitrary values in Tailwind?
A: Square brackets let you use a one-off value that isn't in the scale: w-[320px], bg-[#1a2b3c]. They suit exact designs, but if you repeat the same value, define it in your theme as a named token instead.

Q: How do you reuse Tailwind styles?
A: The recommended way is to extract a React component, like a Button that takes a variant prop and maps it to class strings, so the classes live in one place. @apply in CSS also works, but Tailwind recommends it only sparingly.

Q: How do you format Tailwind classes consistently in a team?
A: Use the official prettier-plugin-tailwindcss, which sorts class names into a consistent order on save. Use clsx to combine conditional classes. Editor extensions give autocomplete.
