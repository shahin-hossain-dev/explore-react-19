import { useEffect, useMemo, useState } from "react";

const slowFunction = (num: number) => {
  console.log("calling slow function");

  for (let i = 1; i <= 1000000000; i++) {}
  return num * 2;
};

const ExploreUseMemo = () => {
  const [number, setNumber] = useState(0);
  const [dark, setDark] = useState(false);

  const doubleNumber = useMemo(() => {
    return slowFunction(number);
  }, [number]);

  const theme = useMemo(() => {
    return {
      backgroundColor: dark ? "black" : "white",
      color: dark ? "white" : "black",
      padding: "1rem",
      fontSize: "2rem",
    };
  }, [dark]);

  useEffect(() => {
    console.log("theme create"); //test theme reference
  }, [theme]);

  return (
    <div>
      <h2>Explore useMemo Hook</h2>
      <input
        type="number"
        value={number}
        style={{ width: "50%", padding: "1rem", fontSize: "20px" }}
        onChange={(e) => setNumber(parseInt(e.target.value))}
      />
      <br />
      <button
        onClick={() => setDark(!dark)}
        style={{ padding: "0.5rem", fontSize: "2rem" }}
      >
        Change Theme
      </button>
      <div style={theme}> {doubleNumber}</div>
    </div>
  );
};

export default ExploreUseMemo;

/**
 * কেন এখানে useMemo hook করা হলো
 *
 * useMemo use করা হয় কোনো performance optimization এর জন‍্য ।
 * আমরা জানি, component এর মধ‍্যে state or props change হলে  component re-render হয়।
 * unnecessary re-render কে prevent করার জন‍্য useMemo use  করা হয়।
 * useMemo big calculation value কে memorized করে রাথতে পারে।
 * dependency এর উপর  ভিত্তি করে useMemo re-call হয়।
 * এখানে setNumber function দিয়ে number state কে change করা হচ্ছে, state change হলে component re-render হবে।
 * re-render হলে slow function call হবে, slowFunctional calculation করে result দিবে।
 * কিন্তু কথা  এখানে বিষয় হলো যদি number state ছাড়া অন‍্য state বা props change হয় তাহলেও এই slowFunction run হবে এটাই unnecessary render
 * এতে করে performance problem হবে।
 * useMemo দিয়ে slowFunction কে wrap করে দিলে useMemo value কে memorized করে রাখবে
 * এবং শুধু number state হলে useMemo re-call হবে। ফলে অন‍্য state অথবা props change হলে slowFunction call হবে না।
 *
 *
 * 2nd concept of useMemo:
 *
 * Referential Equality
 *
 * এখানে theme হলো object যা একটি reference type data
 * component re-render এর সাথে এটি প্রতিবার re-create হবে বা নতুন reference create হবে। যদিও আগের value এবং বতর্মান value same থাকে
 * এতে করে performance hamper হয়। এখানে useMemo reference কে value আকরে cache করে বা memorized করে।
 * যদি reference value change হয় তাহলে re-create হবে অন‍্যথায় same value return করবে। ফলে component optimized হবে।
 *
 *  */
