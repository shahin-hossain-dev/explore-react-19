import { FC, useOptimistic, useState } from "react";

type MessageInputProps = {
  addOptimisticMessage: (action: string) => void;
  sendMessage: (formData: FormData) => void;
};

const MessageInput: FC<MessageInputProps> = ({
  addOptimisticMessage,
  sendMessage,
}) => {
  const handleSendMessage = async (formData: FormData): Promise<void> => {
    addOptimisticMessage(formData.get("message"));
    await sendMessage(formData);
  };

  return (
    <div className="text-center">
      <form action={handleSendMessage}>
        <input
          type="text"
          name="message"
          placeholder="write message"
          className="border border-sky-400 p-2 text-2xl"
          required={true}
        />
        <button type="submit" className="px-4 py-2 bg-sky-400 text-2xl ">
          Send
        </button>
      </form>
    </div>
  );
};

type Message = {
  message: string;
  sending?: boolean;
};

type MessageProps = {
  messages: Message[];
  sendMessage: (formData: FormData) => void;
};

const Thread: FC<MessageProps> = ({ messages, sendMessage }) => {
  const [optimisticMessage, addOptimisticMessage] = useOptimistic(
    messages,
    (currentState, newMessage: string) => {
      return [...currentState, { message: newMessage, sending: true }];
    }
  );

  console.log(optimisticMessage, messages);

  return (
    <div className="p-20">
      <MessageInput
        addOptimisticMessage={addOptimisticMessage}
        sendMessage={sendMessage}
      />
      {optimisticMessage.map((message, idx) => (
        <div key={idx}>
          <p className="text-center text-2xl text-violet-700 relative">
            {message.message}
            <span className="text-gray-500">
              {message.sending && <span className=" absolute">Sending...</span>}
            </span>
          </p>
        </div>
      ))}
    </div>
  );
};

const deliverMessage = async (message: string): Promise<string> => {
  await new Promise((resolve) => {
    setTimeout(resolve, 2000);
  });
  return message;
};

const Message = () => {
  const [messages, setMessage] = useState<Message[]>([{ message: "Hello" }]);

  const sendMessage = async (formData: FormData) => {
    //new input message here
    const newMessage = formData.get("message");
    const result = await deliverMessage(newMessage);
    setMessage((messages) => [...messages, { message: result }]);
  };

  return (
    <div>
      <Thread messages={messages} sendMessage={sendMessage} />
    </div>
  );
};

export default Message;

/**
 * About use optimistic
 *
 * Optimistic update মানে হলো — server থেকে confirmation না আসার আগেই UI-তে ফলাফল দেখিয়ে দেওয়া।
 * এটি ইউজারকে দ্রুত response দেয়।
 *
 * যেমন কোনো post করলে backend থেকে response আসার আগেই ঐটা  UI তে update করে দেয়া।
 * এবং আবার যখন real response আসে তখন সেটা update করে দেয়। এখানে একটা pending state পাওয়া যায়।
 */
