// Build a tiny global store (Zustand-style) with useSyncExternalStore

// Build a tiny Zustand-style store (create, getState, setState, subscribe) and a React hook using useSyncExternalStore with selector support.
// listerens would be array of functions who have subscribed so every function needs to know state has changed

const createStore = (initialState) => {
  let state = initialState;
  let listener = [];

  function getState() {
    return state;
  }

  function setState(newState) {
    state = newState;
    listener.forEach((fn) => {
      fn();
    });
  }

  function subscribe(fn) {
    listener.push(fn);

    return () => listener.splice(listener.indexOf(fn), 1);
  }

  return { getState, setState, subscribe };
};

const store = createStore(5);

const unsubscribe = store.subscribe(() => {
  console.log("changed! new value:", store.getState());
});

store.setState(10); // changed! new value: 10
store.setState(20); // changed! new value: 20
// store.getState()

unsubscribe();
store.setState(30); // kuch print nahi hoga
store.getState()
