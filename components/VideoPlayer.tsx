import React from 'react';
import { Video } from '../types';
import { LikeIcon, DislikeIcon, ShareIcon, DotsVerticalIcon, DownloadIcon } from './Icons';
import VideoPreviewCard from './VideoPreviewCard';

const mockVideos: Video[] = Array.from({ length: 15 }).map((_, i) => ({
  id: `rec-video-${i + 1}`,
  thumbnailUrl: `https://picsum.photos/seed/rec${i + 1}/320/180`,
  avatarUrl: `https://picsum.photos/seed/rec-avatar-${i + 1}/40/40`,
  title: `Recommended: A Very Interesting Video Title Number ${i + 1}`,
  channelName: `Recommender ${i + 1}`,
  views: `${Math.floor(Math.random() * 500)}K views`,
  uploadedAt: `${i + 2} days ago`,
}));

interface VideoPlayerProps {
    video: Video;
    onVideoSelect: (video: Video) => void;
}

const ActionButton: React.FC<{icon: React.ReactNode, text: string, split?: boolean}> = ({ icon, text, split }) => (
    <div className="flex items-center bg-[#272727] hover:bg-zinc-700 rounded-full cursor-pointer">
        <div className={`flex items-center px-4 py-2 space-x-2 ${split ? 'pr-3 border-r border-zinc-600' : ''}`}>
            {icon}
            <span className="text-sm font-semibold">{text}</span>
        </div>
        {split && <div className="px-3 py-2"><DislikeIcon className="h-5 w-5"/></div>}
    </div>
);


const VideoPlayer: React.FC<VideoPlayerProps> = ({ video, onVideoSelect }) => {
    return (
        <div className="flex flex-col lg:flex-row max-w-full mx-auto px-4 py-4 lg:px-6 lg:py-6 gap-6">
            {/* Left Column: Player and Details */}
            <div className="flex-1 lg:max-w-[calc(100%-26rem)]">
                <div className="aspect-video bg-black rounded-xl overflow-hidden shadow-lg">
                    <video src="https://storage.googleapis.com/web-dev-assets/video-and-source-tags/chrome.mp4" controls autoPlay className="w-full h-full"></video>
                </div>

                <div className="mt-4">
                    <h1 className="text-xl font-bold text-white">{video.title}</h1>
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mt-3">
                        <div className="flex items-center mb-3 sm:mb-0">
                            <img src={video.avatarUrl} alt={video.channelName} className="w-10 h-10 rounded-full" />
                            <div className="ml-3">
                                <p className="text-white font-semibold">{video.channelName}</p>
                                <p className="text-zinc-400 text-sm">2.3M subscribers</p>
                            </div>
                            <button className="ml-5 bg-white text-black font-semibold px-4 py-2 rounded-full text-sm hover:bg-zinc-200">Subscribe</button>
                        </div>
                        <div className="flex items-center space-x-2 overflow-x-auto pb-2">
                           <ActionButton icon={<LikeIcon className="h-5 w-5"/>} text="1.2K" split />
                           <ActionButton icon={<ShareIcon className="h-5 w-5"/>} text="Share" />
                           <ActionButton icon={<DownloadIcon className="h-5 w-5"/>} text="Download" />
                           <button className="p-2 bg-[#272727] hover:bg-zinc-700 rounded-full">
                                <DotsVerticalIcon className="h-5 w-5" />
                           </button>
                        </div>
                    </div>
                </div>

                <div className="mt-4 bg-[#272727] p-3 rounded-xl text-sm text-zinc-300">
                    <p className="font-semibold">{video.views} &nbsp;&bull;&nbsp; {video.uploadedAt}</p>
                    <p className="mt-2">This is a sample video description. Real descriptions can be much longer and contain links, hashtags, and other information about the video content.</p>
                </div>

                <div className="mt-6">
                    <h2 className="text-lg font-bold">Comments</h2>
                    <p className="text-zinc-400 mt-2">Comments section is under construction.</p>
                </div>
            </div>

            {/* Right Column: Recommendations */}
            <div className="lg:w-96 lg:min-w-[24rem] shrink-0">
                <h2 className="text-lg font-bold mb-3">Up next</h2>
                <div className="space-y-3">
                    {mockVideos.map(v => <VideoPreviewCard key={v.id} video={v} onVideoSelect={onVideoSelect} />)}
                </div>
            </div>
        </div>
    );
};

export default VideoPlayer;
