import logo from './logo.svg';import './App.css';
import { useEffect, useState, useSyncExternalStore } from 'react';
import { useFormState } from 'react-dom';
import A from './components/A';
import B from './components/B';

function App() {
  const [value, setValue] = useState("");
  const [posts, setPosts] = useState([]);

  

  useEffect(()=>{
    fetch("https://jsonplaceholder.typicode.com/posts")
    .then(respose => respose.json())
    .then(posts => setPosts(posts));
  }, []);

  return (
    <div style={{padding:"1rem"}}>
      <input 
        value={value}
        onChange={e=> setValue(e.target.value)}/>
      <div style={{display:'flex'}}>
        
        <A message={value} posts={posts} />
        <B message={value} posts={posts} />
        
      </div>
    </div>
  );
}

export default App;
