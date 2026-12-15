import { useSelector , useDispatch } from "react-redux";

import {
    increment,
    decrement,
    reset,
    incrementByAmount
} from "../redux/counterSlice";

function Counter (){

    const count = useSelector(
        (state) => state.counter.count
    );

    const dispatch = useDispatch();

    return(
     <div>
      <h1>Count: {count}</h1>

            <button onClick={() => dispatch(increment())}>
                Increase
            </button>

            <button onClick={() => dispatch(decrement())}>
                Decrease
            </button>

            <button onClick={() => dispatch(incrementByAmount(5))}>
                Increase By 5
            </button>

            <button onClick={() => dispatch(reset())}>
                Reset
            </button>



     </div>


    );

}

export default Counter ;