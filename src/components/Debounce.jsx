import { useState, useEffect } from "react";

const Debounce = () => {
  const [input, setInput] = useState('');
  const [debounce, setDebounce] = useState('');

  useEffect(() =>{
    const handler = setTimeout(() =>{
        setDebounce(input)
    },1000)

    return () => clearTimeout(handler)
  },[input])

  return(
    <div>
        <h2>Debounce</h2>
        <div>
            <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="write something"
            />
        </div>
        <h2>Input Search: {input}</h2>
        <h2>Debounce Search: {debounce}</h2>
    </div>
  )
};
export default Debounce;
