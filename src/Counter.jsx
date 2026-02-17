import { useReducer, useState } from "react"
import './Counter.css'


function Counter(){
   
    const initialState ={
        count:0
    }
 function reducer(state,action){
     switch(action.type){
        case 'increment':
            return {count: state.count+ action.payload}
        case 'decrement':
            return {count: state.count - action.payload}
        case 'reset':
            return initialState;
        default:
            return state;
     }
 }
    

  const [state, dispatch] = useReducer(reducer, initialState);
    return(
        <div className="counter-container">
           <p className="count-display">{state.count}</p>
           <button onClick={()=> dispatch({type: 'increment', payload: 1})}>Increment</button>
           <button onClick={()=> dispatch({type: 'decrement',payload: 1})}>Decrement</button>
           <button onClick={()=> dispatch ({type: 'reset', })}>Reset</button>
        </div>
    )

}
export default Counter