# Set: useReducer and Context
Description: When and how to use useReducer, reducer design, modelling async status and timers, and sharing state with Context without prop drilling.

Q: What is useReducer, and when do you use it instead of useState?
A: useReducer manages state through a reducer function: you dispatch actions describing what happened, and the reducer calculates the next state. Use it when state is complex or several values change together. useState is simpler for independent values. A reducer keeps update logic in one place, which is easier to test.

Q: What does useReducer take and return?
A: const [state, dispatch] = useReducer(reducer, initialState). The reducer is a function (state, action) => newState. Calling dispatch(action) runs the reducer with the current state, and the component re-renders with the result.

Q: What does an action look like, and how is a reducer usually written?
A: An action is a plain object with a type and an optional payload: { type: 'added', payload: item }. The reducer usually uses a switch on action.type, and each case returns a new state: return { ...state, items: [...state.items, action.payload] }. The default case should throw for unknown actions.

Q: What rules must a reducer follow?
A: It must be pure: the same state and action always give the same result, with no API calls, timers or random values. Never mutate the old state; return a new object. That's why it's usually defined outside the component.

Q: How do you reset reducer state?
A: Keep the starting state in a constant like initialState, and handle a reset action by returning it: case 'reset': return initialState. That's one line instead of setting several useState values back one by one.

Q: How would you model loading, success and error with a reducer?
A: Keep a status field in state, like 'idle', 'loading', 'ready' or 'error'. Dispatch an action before the request, one with the data on success, and one on failure. The UI renders by status. This avoids impossible combinations, like loading and error both true, which separate booleans allow.

Q: Why put calculations inside the reducer instead of in event handlers?
A: The reducer has the latest state and knows the rules of the app, so keeping transitions there puts the logic in one place. A handler only says what happened, like an answer was selected, and the reducer decides how score and status change. Spreading that math across handlers makes it easy to miss a case.

Q: How would you build a countdown timer with useReducer and useEffect?
A: Keep secondsRemaining in reducer state. An effect starts a setInterval that dispatches { type: 'tick' } every second and returns a function that clears it. The reducer decrements the value on tick, and sets status to 'finished' at 0.

Q: What problem does Context solve?
A: Context lets a parent make a value available to any component below it without passing props through every level. That solves prop drilling for data many components need, like the current user or theme. You create it with createContext, wrap the tree in a provider, and read it with useContext.

Q: How do you create and use a context?
A: Create it with const ThemeContext = createContext(defaultValue). Wrap the tree in <ThemeContext value={theme}> (earlier React versions use ThemeContext.Provider). Read it in any descendant with useContext(ThemeContext). When the value changes, every component reading it re-renders.

Q: What are the performance caveats of Context?
A: Every component that reads a context re-renders when its value changes, even if it uses only part of it. Passing a new object as the value each render, like value={{ user, setUser }}, re-renders consumers every time. Memoize the value, and keep frequently changing values out of context.

Q: How do you combine useReducer and Context?
A: Hold state with useReducer in a provider component, then provide state and dispatch through context. Components anywhere below read state and call dispatch without prop drilling. It's a lightweight, Redux-like setup that suits app-wide state of moderate size.

Q: When would you use Redux or Zustand instead of Context?
A: Context passes a value down the tree but isn't a full state tool: any change re-renders all its consumers. For state that changes often or is read by many components, use a store like Redux Toolkit or Zustand, where components subscribe to just the slice they need. For theme or auth, Context is enough.
