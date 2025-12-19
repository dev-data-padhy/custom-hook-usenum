import { useState } from "react";

export const useNum = (initialValue) => {
    const [num, setNum] = useState(initialValue);

    const increment = () => setNum(prev => prev + 1);
    const decrement = () => setNum(prev => prev - 1);

    return { num, increment, decrement };
};
