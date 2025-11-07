import React from 'react';
import { Video } from '../types';
import { DotsVerticalIcon } from './Icons';

interface VideoCardProps {
  video: Video;
  onVideoSelect: (video: Video) => void;
}

const VideoCard: React.FC<VideoCardProps> = ({ video, onVideoSelect }) => {
  return (
    <div className="flex flex-col group cursor-pointer" onClick={() => onVideoSelect(video)}>
      <div className="relative">
        <img
          src={video.thumbnailUrl}
          alt={video.title}
          className="w-full h-auto object-cover rounded-xl"
        />
        <span className="absolute bottom-1 right-1 bg-black bg-opacity-75 text-white text-xs px-1.5 py-0.5 rounded">
          {`${Math.floor(Math.random() * 60)}:${Math.floor(Math.random() * 60).toString().padStart(2, '0')}`}
        </span>
      </div>
      <div className="flex items-start mt-3">
        <img
          src={video.avatarUrl}
          alt={video.channelName}
          className="h-9 w-9 rounded-full mr-3 flex-shrink-0"
        />
        <div className="flex-1">
          <h3 className="text-white font-medium text-base leading-snug break-words">
            {video.title}
          </h3>
          <div className="text-zinc-400 text-sm mt-1">
            <p>{video.channelName}</p>
            <div className="flex items-center">
              <span>{video.views}</span>
              <span className="mx-1.5 text-xs">&#8226;</span>
              <span>{video.uploadedAt}</span>
            </div>
          </div>
        </div>
        <button className="opacity-0 group-hover:opacity-100 p-1 text-white" onClick={(e) => e.stopPropagation()}>
          <DotsVerticalIcon />
        </button>
      </div>
    </div>
  );
};

export default VideoCard;