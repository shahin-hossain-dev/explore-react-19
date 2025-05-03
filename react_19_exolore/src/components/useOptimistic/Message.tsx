import { FC, useState } from "react";

type Message = {
  message: string;
};

type MessageProps = {
  messages: Message[];
};

const Thread: FC<MessageProps> = ({ messages }) => {
  return (
    <div>
      {messages.map((message, id) => (
        <div key={id}>{message.message}</div>
      ))}
    </div>
  );
};

const Message = () => {
  const [messages, setMessage] = useState<Message[]>([{ message: "Hello" }]);
  return (
    <div>
      <Thread messages={messages} />
    </div>
  );
};

export default Message;
