import { FC, memo, useState } from "react";

type GreetingProps = {
  name: string;
};

const Greeting: FC<GreetingProps> = memo(({ name }) => {
  console.log("Greeting Re-render");
  return (
    <>
      <div className="text-center">
        <p>Hi! I'm {name}</p>
      </div>
    </>
  );
});

const ReactMemo = () => {
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");

  // console.log("component re-render");

  return (
    <div>
      <div className="flex items-center justify-center">
        <form action="">
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="border border-sky-400 px-3 py-2 rounded outline-0"
            placeholder="Enter Your Name"
          />
          <p className="py-1" />
          <input
            type="text"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            className="border border-sky-400 px-3 py-2 rounded outline-0"
            placeholder="Enter Your Address"
          />
        </form>
      </div>
      <Greeting name={name} />
    </div>
  );
};

export default ReactMemo;

/**
 * React.memo হলো React এর একটি Higher Order Component (HOC) যা functional components এর performance optimization এর জন্য ব্যবহার করা হয়।
 * এটি বিশেষভাবে props পরিবর্তন না হলে, component-টিকে re-render হতে বাধা দেয়।
 * অর্থাৎ, যখন একই props আসবে, তখন React component-টি আবার render করবে না, শুধু পূর্বের render ব্যবহার করবে।
 * এইভাবে, unnecessary re-renders কমানো যায়, এবং app এর পারফরম্যান্স ভালো থাকে।
 */
