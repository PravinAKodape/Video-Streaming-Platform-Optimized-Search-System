import React from "react";
import { useEffect } from "react";
import { closemenu } from "../Utils/appSlice";
import { useDispatch } from "react-redux";
import { useSearchParams } from "react-router-dom";
import Comments from "./Comments";
import LiveChat from "./LiveChat";

const Watchpage = () => {
  const [searchParam] = useSearchParams();
  console.log(searchParam.get("v"));

  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(closemenu());
  }, []);

  return (
    <div className="  mx-[140px] my-10 w-full">
      <div className=" flex">
        <iframe
          width="1200"
          height="670"
          src={"https://www.youtube.com/embed/" + searchParam.get("v")}
          title="YouTube video player"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
          autoPlay
        ></iframe>
        <LiveChat/>
      </div>


      <Comments />
    </div>
  );
};

export default Watchpage;
