import React, { useReducer } from "react";

// 👉 Step 1: Initial State
const initialState = {
   count: 0,
};

// 👉 Step 2: Reducer  Function
function reducer(state, action) {
  switch (action.type) {
    case "INCREMENT":
      return { count: state.count + 1 };

    case "DECREMENT":
      return { count: state.count - 1 };

    case "RESET":
      return { count: 0 };

    default:
      return state;
  }
}

// 👉 Step 3: Component
function Counter() {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Counter: {state.count}</h1>

      {/* 👉 Increment */}
      <button onClick={() => dispatch({ type: "INCREMENT" })}>
        ➕ Add
      </button>

      {/* 👉 Decrement */}
      <button onClick={() => dispatch({ type: "DECREMENT" })}>
        ➖ Decrease
      </button>

      {/* 👉 Reset */}
      <button onClick={() => dispatch({ type: "RESET" })}>
        🔄 Reset
      </button>
    </div>
  );
}

export default Counter;