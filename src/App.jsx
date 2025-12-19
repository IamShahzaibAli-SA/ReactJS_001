import { useState } from 'react'
import './App.css'

function App() {
  const [length, setLength] = useState(7)
  const [numberAllowed, setNumberAllowed] = useState(false);
  const [charAllowed, setCharAllowed] = useState(false);
  const [password, setPassword] = useState("sad");

  const PasswordGenerator = () =>{
    let pass = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    if (numberAllowed) str += "0123456789";
    if (charAllowed) str += "!@#$%^&*()_-+=~`";

    for(let i = 0; i <= length; i++){
      let char = Math.ceil(Math.random() * str.length);
      pass += str.charAt(char);
    }

    setPassword(pass);
  }

  return (
    <>
      <div className='flex justify-center'>
        <div className='bg-gray-500 p-4'>
          <div className='my-3'>
            <h2 className='text-center text-white font-semibold text-[25px]'>Password Generator!</h2>
          </div>
          <div>
            <input 
            type="text"
            readOnly
            className='w-[600px] bg-white py-3 px-3' 
            value={password}
            onChange={PasswordGenerator}
            />
          </div>
          <div className='flex'>
            <div>
              <input 
              type="range"
              min={5}
              max={30}
              value={length}
              onChange={(e)=>setLength(e.target.value)}
              />
            </div>
            <div>
              <p>Length: {length}</p>
            </div>
            <div>
              <input 
              type="checkbox" 
              value={numberAllowed}
              onChange={(e)=>setNumberAllowed(!e.target.value)}
              />
              <label>Numbers</label>
            </div>
            <div>
              <input 
              type="checkbox" 
              value={charAllowed}
              onChange={(e)=>setCharAllowed(!e.target.value)}
              />
              <label>Characters</label>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default App
