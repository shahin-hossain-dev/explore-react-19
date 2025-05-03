import { use, FC, Suspense } from "react";

interface Quote {
  id: number;
  quote: string;
  author: string;
}

const fetchQuote = async (): Promise<Quote | undefined> => {
  const res = await fetch("https://dummyjson.com/quotes/random");
  return res.json();
};
const fetchPromise = fetchQuote();

const QuoteItem = () => {
  const quote = use(fetchPromise);

  return (
    <div className="text-center">
      <h2 className="text-xl font-bold">{quote?.quote}</h2>
      <p> by {quote?.author}</p>
    </div>
  );
};
const Quote = () => {
  return (
    <Suspense fallback={<div className="text-center">Loading...</div>}>
      <QuoteItem />
    </Suspense>
  );
};

export default Quote;
