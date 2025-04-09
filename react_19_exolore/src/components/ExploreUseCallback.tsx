import { useCallback, useMemo, useState } from "react";
import List from "./List";

const ExploreUseCallback = () => {
  const [number, setNumber] = useState(0);
  const [dark, setDark] = useState(false);

  const getItems = useCallback(() => {
    return [number, number + 1, number + 2];
  }, [number]);

  //referential equality only re-create when dependency change
  const theme = useMemo(() => {
    return {
      backgroundColor: dark ? "black" : "white",
      color: dark ? "white" : "black",
      padding: "1rem",
    };
  }, [dark]);

  return (
    <div style={theme}>
      <h2>useCallback Hook</h2>
      <input
        type="number"
        value={number}
        onChange={(e) => setNumber(parseInt(e.target.value))}
        style={{ width: "50%", padding: "1rem", fontSize: "20px" }}
      />
      <br />
      <button
        onClick={() => setDark(!dark)}
        style={{ padding: "0.5rem", fontSize: "2rem" }}
      >
        Toggle Theme
      </button>
      <List getItems={getItems} />
    </div>
  );
};

export default ExploreUseCallback;

/**
 * useCallback ও অতিরিক্ত re-render prevent  করে
 * useCallback function কে  memorized করে রাখে এবং dependency এর উপর  ভিত্তি করে call করে।
 * ফলে function unnecessary call হয় না।
 * useCallback একটি callback function return করে।
 * যখন কোনো function slow কাজ করে এবং unnecessary call হয়ে যায় তখন useCallback use করতে হবে।
 *
 * useMemo and useCallback এর মধ‍্যে পাথর্ক‍্য হলো
 *
 * useMemo return করে value
 * useCallback return করে callback function
 *
 *  */
