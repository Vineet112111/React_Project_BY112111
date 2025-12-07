import { useState } from 'react'
import './App.css'


function App() {
  const [password, setPassword] = useState("vineet");
  const [len,setLen]=useState(6);
  const [numAllowed, setNumAllowed] = useState(false);
  const [charAllowed, setCharAllowed] = useState(false);


  const x="abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const n="0123456789";
  const c="!@#$%^&*()_+~`|}{[]:;?><,./-=";

  function generatePassword() {
    // Password generation logic will go here
    
    let news=x;
    let pass="";
    let remainingLen=len;

    if(numAllowed){
      news+=n;
      pass+=n[Math.floor(Math.random()*n.length)];
      remainingLen-=1;
    }
    if(charAllowed){
      news+=c;
      pass+=c[Math.floor(Math.random()*c.length)];
      remainingLen-=1;
    }

    for(let i=0;i<remainingLen;i++){
      let index=Math.floor(Math.random()*news.length)
      pass+=news[index];
    }

    setPassword(shuffleString(pass));
  }

  const shuffleString = (str) => {
        let arr = str.split("");

        for (let i = arr.length - 1; i > 0; i--) {
          let j = Math.floor(Math.random() * (i + 1));
          [arr[i], arr[j]] = [arr[j], arr[i]];
        }
        return arr.join("");
      };

  function runCopy() {
    navigator.clipboard.writeText(password);
    alert(`Password Copied to Clipboard : ${password}`);
  }

return (
  <div className="min-h-screen bg-gradient-to-br from-purple-600 via-pink-500 to-blue-600 flex items-center justify-center p-4">
    {/* Main Card with Glassmorphism Effect */}
    <div className="relative backdrop-bludge-lg bg-white/20 border border-white/30 rounded-3xl shadow-2xl p-8 max-w-sm w-full overflow-hidden">
      
      {/* Floating Background Orbs */}
      <div className="absolute -top-10 -left-10 w-72 h-72 bg-purple-400/30 rounded-full blur-3xl"></div>
      <div className="absolute -bottom-10 -right-10 w-80 h-80 bg-pink-400/30 rounded-full blur-3xl"></div>

      <div className="relative z-10 space-y-8">

        {/* Header */}
        <div className="text-center">
          <h1 className="text-4xl font-bold text-white drop-shadow-lg">
            SecurePass
          </h1>
          <p className="text-white/80 text-sm mt-1">
            Generate strong & secure passwords instantly
          </p>
        </div>

        {/* Password Display */}
        <div className="relative group">
          <input
            type="text"
            value={password}
            readOnly
            className="w-full px-5 py-4 bg-white/10 backdrop-blur-md border border-white/30 rounded-xl text-white text-lg font-mono tracking-wider placeholder-white/50 focus:outline-none focus:ring-4 focus:ring-white/30 transition-all"
            placeholder="Your password appears here..."
          />
          {/* Glow effect */}
          <div className="absolute inset-0 rounded-xl bg-white/10 blur-xl group-hover:blur-2xl transition-all"></div>
        </div>

        {/* Generate Button */}
        <button
          onClick={generatePassword}
          className="w-full py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold text-lg rounded-xl shadow-lg hover:shadow-purple-500/50 transform hover:scale-[1.02] transition-all duration-200"
        >
          Generate New Password
        </button>

        {/* Options */}
        <div className="space-y-6 pt-4">

          {/* Checkboxes - Stylish Toggle Style */}
          <div className="space-y-4">
            <label className="flex items-center justify-between cursor-pointer group">
              <span className="text-white font-medium">Include Numbers</span>
              <input
                id="numCheck"
                type="checkbox"
                checked={numAllowed}
                onChange={(e) => setNumAllowed(e.target.checked)}
                className="sr-only"
              />
              <div className="w-14 h-7 bg-white/20 rounded-full relative transition-all group-hover:bg-white/30">
                <div className="absolute top-1 left-1 w-5 h-5 bg-white rounded-full transition-transform duration-300 translate-x-0 data-[checked=true]:translate-x-7 shadow-md"></div>
              </div>
            </label>

            <label className="flex items-center justify-between cursor-pointer group">
              <span className="text-white font-medium">Include Special Characters</span>
              <input
                id="charCheck"
                type="checkbox"
                checked={charAllowed}
                onChange={(e) => setCharAllowed(e.target.checked)}
                className="sr-only"
              />
              <div className="w-14 h-7 bg-white/20 rounded-full relative transition-all group-hover:bg-white/30">
                <div className="absolute top-1 left-1 w-5 h-5 bg-white rounded-full transition-transform duration-300 translate-x-0 data-[checked=true]:translate-x-7 shadow-md"></div>
              </div>
            </label>
          </div>

          {/* Length Slider */}
          <div className="space-y-3">
            <div className="flex justify-between text-white">
              <span className="font-medium">Password Length</span>
              <span className="font-bold text-xl">{len}</span>
            </div>
            <input
              type="range"
              min="4"
              max="20"
              value={len}
              onChange={(e) => {
                setLen(Number(e.target.value));
              }}
              className="w-full h-3 bg-white/20 rounded-full appearance-none cursor-pointer slider-thumb"
              style={{
                background: `linear-gradient(to right, #c084fc ${(len - 4) * 6.25}%, #ffffff33 ${(len - 4) * 6.25}%)`
              }}
            />
          </div>
        </div>

        {/* Copy Button */}
        <button
          onClick={runCopy}
          className="w-full py-3 bg-white/15 hover:bg-white/25 text-white font-semibold rounded-xl backdrop-blur-md border border-white/20 transition-all duration-200 hover:scale-[1.02]"
        >
          Copy to Clipboard
        </button>

        {/* Footer Note */}
        <p className="text-center text-white/60 text-xs">
          Generate a strong password using SecurePass! -   By VineetAlvi
        </p>
      </div>
    </div>


    {/* Custom CSS for thumb (add in index.css or App.css) */}

    <style jsx>{`
      .slider-thumb::-webkit-slider-thumb {
        appearance: none;
        width: 20px;
        height: 20px;
        background: white;
        border-radius: 50%;
        cursor: pointer;
        box-shadow: 0 4px 10px rgba(0,0,0,0.3);
      }
      .slider-thumb::-moz-range-thumb {
        width: 20px;
        height: 20px;
        background: white;
        border-radius: 50%;
        cursor: pointer;
        border: none;
        box-shadow: 0 4px 10px rgba(0,0,0,0.3);
      }
      input[type="checkbox"]:checked + div > div {
        transform: translateX(28px);
      }
      [data-checked="true"] {
        transform: translateX(28px);
      }
    `}</style>
  </div>
);

}

export default App
