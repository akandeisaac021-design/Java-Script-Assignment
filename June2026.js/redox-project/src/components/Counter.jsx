import React from "react";
import { useSelector, useDispatch } from "react-redux";

const Counter = () => {
    const value = useSelector((state) => state.counter.count);
    const dispatch = useDispatch();

  return (
    <div>
        <p>{value}</p>
        <button onClick={() => dispatch(increment())}>+1</button>
        <button onClick={() => dispatch(decrement())}>-1</button>
        <button onClick={() => dispatch(reset())}>Reset</button>
    </div>
  )
}

export default Counter