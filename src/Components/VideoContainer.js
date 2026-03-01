import React from "react";
import VideoCard from "./VideoCard";
import { useEffect, useState } from "react";
import { Youtube_Api_URL } from "../Utils/constant";
import { Link } from "react-router-dom";

const VideoContainer = () => {
  const [video, setVideo] = useState(null);

  const getVideos = async () => {
    const videos = await fetch(Youtube_Api_URL);
    const json = await videos.json();
    console.log(json);
    return setVideo(json.items);
  };

  useEffect(() => {
    getVideos();
  }, []);

  return (
    <div className=" flex flex-wrap gap-3">
      {video && video.map((data) => <Link to={"/watch?v=" + data.id}> <VideoCard key={data.id} info={data} /> </Link>)}
    </div>
  );
};

export default VideoContainer;
