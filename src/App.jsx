import { useState, useEffect, useRef } from 'react';
import { useTerminal } from './hooks/userTerminal';
import { commands } from "./commands";

import './styles/terminal.css'
import './app.css'

function App() {
  const {output, runCommand, prompt} = useTerminal();
  const [input, setInput] = useState("");
  const inputRef = useRef(null);
  const terminalEndRef = useRef(null);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isThemesOpen, setIsThemesOpen] = useState(false);
  // const [settingsbarColor, setSettingsbarColor] = useState('');
  const [terminalBgColor, setTerminalBgColor] = useState("black");
  const [terminalTextColor, setTerminalTextColor] = useState("white");


  const settingsbarClasses = {
    black: 'bg-gray-700',
    white: 'bg-gray-400',
    brown: 'bg-stone-900',
    purple: 'bg-purple-900',
    blue: 'bg-blue-900',
    red: 'bg-red-900',
    green: 'bg-green-900',
  }
  const bgClasses = {
    black: 'bg-black',
    white: 'bg-white',
    brown: 'bg-stone-600',
    purple: 'bg-purple-600',
    blue: 'bg-blue-600',
    red: 'bg-red-600',
    green: 'bg-green-600',
  }
  const textClasses = {
    black: 'text-black',
    white: 'text-white',
    brown: 'text-stone-600',
    purple: 'text-purple-600',
    blue: 'text-blue-600',
    red: 'text-red-600',
    green: 'text-green-600',
  }
  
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
    className={`terminal-container ${bgClasses[terminalBgColor]} ${textClasses[terminalTextColor]} w-lg h-100 overflow-x-hidden overflow-y-auto`}
    onClick={handleFocus}
    >
      {/* Settingsbar */}
      <div className={`${settingsbarClasses[terminalBgColor]}  flex flex-col items-end h-5 .pr-1 fixed w-lg`}>
      <span 
      className={`cursor-pointer select-none mr-1 text-white`}
      onClick={() => {
        setIsSettingsOpen(!isSettingsOpen)
      }}
      >...</span>
      <ul className={`${isSettingsOpen ? "block" : "hidden"} ${settingsbarClasses[terminalBgColor]} text-white flex flex-col items-start w-40 pl-1`}>
        <li className='cursor-pointer select-none z-2'
        onClick={() => {
          setIsThemesOpen(!isThemesOpen)
        }}
        >Themes
        <ul className={`${isThemesOpen ? 'block' : 'hidden'} `}>
          <li onClick={() => {setTerminalBgColor("black"); setTerminalTextColor("white")}}>Black-White</li>
          <li onClick={() => {setTerminalBgColor("white"); setTerminalTextColor("black")}}>White-Black</li>
          <li onClick={() => {setTerminalBgColor("brown"); setTerminalTextColor("white")}}>Brown-White</li>
          <li onClick={() => {setTerminalBgColor("brown"); setTerminalTextColor("black")}}>Brown-Black</li>
          <li onClick={() => {setTerminalBgColor("purple"); setTerminalTextColor("white")}}>Purple-White</li>
          <li onClick={() => {setTerminalBgColor("purple"); setTerminalTextColor("black")}}>Purple-Black</li>
          <li onClick={() => {setTerminalBgColor("blue"); setTerminalTextColor("white")}}>Blue-White</li>
          <li onClick={() => {setTerminalBgColor("blue"); setTerminalTextColor("black")}}>Blue-Black</li>
          <li onClick={() => {setTerminalBgColor("red"); setTerminalTextColor("white")}}>Red-White</li>
          <li onClick={() => {setTerminalBgColor("red"); setTerminalTextColor("black")}}>Red-Black</li>
          <li onClick={() => {setTerminalBgColor("green"); setTerminalTextColor("white")}}>Green-White</li>
          <li onClick={() => {setTerminalBgColor("green"); setTerminalTextColor("black")}}>Green-Black</li>
        </ul>
        </li>
      </ul>
      </div>
    {/* Show Data */}
    <div
      className='pl-2 pt-5 .whitespace-pre-wrap'>
      {
        output.map((line, i) => (
          <p key={i} className={`.whitespace-pre-wrap ${line === `user-user ${commands[line]}` ? '' : 'whitespace-pre-wrap'}`}>{line}</p>
        ))
      }
      {/* Fake Line To Make It As Ref Than Press  Enter */}
      <div ref={terminalEndRef}/>
    </div>

      <div className='flex items-start gap-1 pl-2'>
        {/* Starter */}
        <span>{prompt}</span>

        {/* Input */}
        <textarea 
        onInput={(e) => {
          e.target.style.height = '20px';
          e.target.style.height = `${e.target.scrollHeight}px`

        }}
        rows={1}
        className='flex-1 outline-none resize-none h-4 min-h-4 max-h-4 leading-tight overflow-hidden mt-0.5'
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
