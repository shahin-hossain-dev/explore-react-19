import { FC, useEffect, useState } from "react";

interface ListProps {
  getItems: () => number[];
}

const List: FC<ListProps> = ({ getItems }) => {
  const [numbers, setNumbers] = useState<number[]>([]);

  useEffect(() => {
    console.log("render list");
    setNumbers(getItems());
  }, [getItems]);

  return (
    <div>
      {numbers.map((number, idx) => (
        <p key={idx} style={{ fontSize: "2rem" }}>
          {number}
        </p>
      ))}
    </div>
  );
};

export default List;
