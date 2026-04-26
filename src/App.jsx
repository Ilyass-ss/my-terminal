import { useState, useEffect, useRef } from 'react';
import { useTerminal } from './hooks/userTerminal';
import './styles/terminal.css'

function App() {
  const {output, runCommand, prompt} = useTerminal();
  const [input, setInput] = useState("");
  const inputRef = useRef(null);
  const terminalEndRef = useRef(null);
  
  const handleFocus = () => {
    if (window.getSelection().toString()) return;
    inputRef.current.focus()
  };
  const scrollToBottom = () => {
    terminalEndRef.current?.scrollIntoView({behavior: "smooth"})
  };

  useEffect(() => {
    scrollToBottom()
  }, [output])

  return (

    <div className='h-screen flex justify-center items-center'>
      
     {/* Main Screen */}
    <div 
    className='terminal-container bg-gray-600 text-white w-lg h-100 border-t-20 border-gray-900 pl-2 overflow-y-auto'
    onClick={handleFocus}
    >

    {/* Show Data */}
    <div
      className=''>
      {
        output.map((line, i) => (
          <p key={i} className='whitespace-pre-wrap'>{line}</p>
        ))
      }
      {/* Fake Line To Make It As Ref Than Press  Enter */}
      <div ref={terminalEndRef}/>
    </div>

      <div>
        {/* Starter */}
        <span>{prompt} </span>

        {/* Input */}
        <input 
        className='outline-none'
        type="text"
        ref={inputRef}
        value={input}
        onChange={(e) => setInput(e.target.value)} 
        onKeyDown={e => {
          if (e.key === "Enter") {
            runCommand(input);
            setInput("");
          }
        }}
        />
      </div>    
    </div>      
  </div>
  )
}

export default App
