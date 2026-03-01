import ChatMessage from "./ChatMessage";
import { useEffect , useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addMessage } from "../Utils/chatSlice";
import { generateString, generateName } from "../Utils/helper";

const LiveChat = () => {
  const dispatch = useDispatch();

  const [ comment , setComment ] = useState();

  const chatMessages = useSelector((store) => store.chat.messages);

  useEffect(() => {
    const i = setInterval(() => {
      //API POLLING
      dispatch(
        addMessage({ name: generateName(), message: generateString(25) })
      );
      console.log("API POLLING");
    }, 900);

    return () => clearInterval(i);
  }, []);


  const userChat =(e) => {
      return setComment(e.target.value);
  };

  const sendComment =() => {
    dispatch(
        addMessage({ name: "Pravin K", message: comment  })
      );

    return setComment("");
};

  return (
    <div>
     <p className=" font-bold ml-6 pb-2"> Top chat</p>
      <div className=" w-[450px] h-[670px] ml-4 p-2 border border-black bg-slate-100 rounded-lg overflow-y-scroll flex flex-col-reverse">
        <div className=" m-2 p-2">
          {chatMessages &&
            chatMessages.map((text, index) => (
              <ChatMessage
                key={index}
                name={text.name}
                message={text.message}
              />
            ))}
        </div>
      </div>
      <div className="w-[450px] pl-3 m-4">
          <input type="text" value={comment} placeholder="Enter your comment" className=" w-80 px-3 py-[6px] border border-black rounded-md" onChange={ userChat}/>
          <button type="button"  className=" w-24 bg-gray-800 text-white py-1 rounded-md ml-1" onClick={sendComment}> Send</button>
      </div>

    </div>
  );
};
export default LiveChat;
