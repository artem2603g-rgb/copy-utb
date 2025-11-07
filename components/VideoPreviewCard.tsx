import React from 'react';
import { Video } from '../types';
import { DotsVerticalIcon } from './Icons';

interface VideoPreviewCardProps {
  video: Video;
  onVideoSelect: (video: Video) => void;
}

const VideoPreviewCard: React.FC<VideoPreviewCardProps> = ({ video, onVideoSelect }) => {
  return (
    <div className="flex group cursor-pointer" onClick={() => onVideoSelect(video)}>
      <div className="relative w-40 h-24 shrink-0">
        <img src={video.thumbnailUrl} alt={video.title} className="w-full h-full object-cover rounded-lg" />
        <span className="absolute bottom-1 right-1 bg-black bg-opacity-75 text-white text-xs px-1 py-0.5 rounded">
          {`${Math.floor(Math.random() * 20)}:${Math.floor(Math.random() * 60).toString().padStart(2, '0')}`}
        </span>
      </div>
      <div className="flex-1 ml-3">
        <h3 className="text-white font-medium text-sm leading-snug line-clamp-2">{video.title}</h3>
        <div className="text-zinc-400 text-xs mt-1">
          <p>{video.channelName}</p>
          <div className="flex items-center">
            <span>{video.views}</span>
            <span className="mx-1">&#8226;</span>
            <span>{video.uploadedAt}</span>
          </div>
        </div>
      </div>
      <button className="opacity-0 group-hover:opacity-100 p-1 text-white self-start" onClick={(e) => e.stopPropagation()}>
        <DotsVerticalIcon className="h-4 w-4"/>
      </button>
    </div>
  );
};
export default VideoPreviewCard;
