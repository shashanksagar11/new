import { useState } from "react";
// import "../App.css";

function DynamicForm() {
  const [input, setInput] = useState("");
  const [posts, setPosts] = useState([]);
  const [selectedEmojis, setSelectedEmojis] = useState(false)

  const emojis = ["😊", "❤️", "😍", "👍"];

  const submithandler = () => {
    if (input.trim() === "") return;
    setPosts((prev) => [...prev, input]);
    setInput("");
    setSelectedEmojis(true)
  };

  return (
    <>
      <div>
        <div style={{ display: "flex", gap: "20px", margin: '10px' }}>
          <input
            text="text"
            placeholder="write something..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button onClick={() => submithandler()}>Post</button>
        </div>
        <div style={{ width: "350px", gap: '10px', padding: '10px', margin: '10px', backgroundColor: 'gray' }}>
          {posts && posts.map((word, index) => <p key={index}>{word} Like</p>)}
        </div>
        <div>
          {emojis.map((emoji) =>(
            <p>{selectedEmojis && emoji}</p>
          ))}
        </div>
      </div>
    </>
  );
}

export default DynamicForm;
