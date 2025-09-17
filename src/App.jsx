import { useCallback, useEffect, useRef, useState } from "react";

const LOWERCASE = "abcdefghijklmnopqrstuvwxyz";
const UPPERCASE = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const NUMBERS = "0123456789";
const SYMBOLS = "!@#$%^&*+|?~/";

function App() {
  const [length, setLength] = useState(8);
  const [options, setOptions] = useState({
    numbers: false,
    symbols: false,
  });
  const [password, setPassword] = useState("");
  const passRef = useRef(null);

  // Pure password generator
  const generatePassword = useCallback(() => {
    let availableChars = LOWERCASE + UPPERCASE;
    let result = "";
    let count = 0;

    // Always add at least one number if required
    if (options.numbers) {
      const randNum = NUMBERS[Math.floor(Math.random() * NUMBERS.length)];
      result += randNum;
      availableChars += NUMBERS;
      count++;
    }

    // Always add at least one symbol if required
    if (options.symbols) {
      const randSym = SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)];
      result += randSym;
      availableChars += SYMBOLS;
      count++;
    }

    // Fill the rest of the password (subtracting the already added chars)
    for (let i = count; i < length; i++) {
      const randomChar =
        availableChars[Math.floor(Math.random() * availableChars.length)];
      result += randomChar;
    }

    // Convert to array → shuffle → join
    const shuffled = result.split("");
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }

    return shuffled.join("");
  }, [length, options]);

  // Auto-generate when options change
  useEffect(() => {
    setPassword(generatePassword());
  }, [length, options, generatePassword]);

  const copyToClipboard = () => {
    if (!password) return;
    navigator.clipboard.writeText(password);
    alert("Password copied! ✅");
  };


  return (
    <div className="flex flex-col items-center h-screen bg-slate-900 text-white">
      <h1 className="m-5 text-2xl font-bold text-amber-500">
        Password Generator
      </h1>

      <div className="flex flex-col items-center w-[45%] p-6 rounded-lg bg-slate-800">
        {/* Password Display */}
        <div className="flex w-full mb-4 rounded overflow-hidden">
          <input
            type="text"
            ref={passRef}
            value={password}
            readOnly
            aria-label="Generated password"
            className="flex-1 h-8 px-2 text-amber-500 bg-slate-50 font-medium outline-none"
          />
          <button
            onClick={copyToClipboard}
            className="px-3 h-8 cursor-pointer bg-blue-500 hover:bg-blue-600 transition"
          >
            Copy
          </button>
        </div>

        {/* Options: Length, Number, Symbol */}
        <div className="flex items-center w-full text-amber-500 mb-4">
          <input
            type="range"
            min="5"
            max="40"
            value={length}
            onChange={(e) => setLength(Number(e.target.value))}
            className="cursor-pointer accent-blue-500"
          />
          <span className="ml-2">Length ({length})</span>

          <label className="ml-4 flex items-center">
            <input
              type="checkbox"
              checked={options.numbers}
              onChange={() =>
                setOptions((prev) => ({ ...prev, numbers: !prev.numbers }))
              }
              className="mr-1 accent-blue-500"
            />
            Numbers
          </label>

          <label className="ml-4 flex items-center">
            <input
              type="checkbox"
              checked={options.symbols}
              onChange={() =>
                setOptions((prev) => ({ ...prev, symbols: !prev.symbols }))
              }
              className="mr-1 accent-blue-500"
            />
            Symbols
          </label>
        </div>

        <button
          onClick={() => setPassword(()=>generatePassword())}
          className="px-4 py-1 cursor-pointer bg-blue-500 hover:bg-blue-600 
          rounded transition"
        >
          Generate
        </button>
      </div>
    </div>
  );
}

export default App;