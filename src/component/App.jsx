"use client";

import { useNum } from "../hooks/useNum";

const App = () => {
    const { num, increment, decrement } = useNum(1);

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100">
            <div className="border-4 border-blue-500 rounded-xl p-10 bg-white shadow-xl flex flex-col items-center gap-6">
                <h1 className="text-4xl font-bold text-gray-800">{num}</h1>

                <div className="flex gap-4">
                    <button
                        onClick={increment}
                        className="px-6 py-2 bg-green-500 text-white text-xl rounded-lg shadow hover:bg-green-600 transition cursor-pointer"
                    >
                        +
                    </button>               
                  
                    <button
                        onClick={decrement}
                        className="px-6 py-2 bg-red-500 text-white text-xl rounded-lg shadow hover:bg-red-600 transition cursor-pointer"
                    >
                        -
                    </button>
                </div>
            </div>
        </div>
    );
};

export default App;
