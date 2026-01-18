// Initial State
const initialState = {
  count: 0
};

// Reducer
function reducer(state = initialState, action) {
  switch (action.type) {
    case "INCREMENT":
      return { count: state.count + 1 };
    case "DECREMENT":
      return { count: state.count - 1 };
    default:
      return state;
  }
}

// Create Store
const store = Redux.createStore(reducer);

// Subscribe (UI update)
store.subscribe(() => {
  document.getElementById("count").innerText =
    store.getState().count;
});

// Dispatch actions
document.getElementById("inc").onclick = () => {
  store.dispatch({ type: "INCREMENT" });
};

document.getElementById("dec").onclick = () => {
  store.dispatch({ type: "DECREMENT" });
};
