import React, { useState } from 'react';
import {
  FileText,
  Image,
  MessageSquare,
  Send,
  ThumbsUp,
  Trash2,
  Video,
} from 'lucide-react';
import { useLMS } from '../context/LMSContext';
import { Avatar } from '../components/Avatar';
import { WallPost } from '../types';

export const CommunicationWallPage: React.FC = () => {
  const { user, wallPosts, addWallPost, deleteWallPost, toggleLikePost, addCommentToPost } =
    useLMS();
  const [content, setContent] = useState('');
  const [attachType, setAttachType] = useState<WallPost['attachmentType']>();
  const [openCommentId, setOpenCommentId] = useState<string | null>(null);
  const [commentText, setCommentText] = useState('');

  const handlePost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim()) return;
    addWallPost(
      content.trim(),
      attachType,
      attachType === 'Document' ? 'Shared_Learning_Note.pdf' : undefined
    );
    setContent('');
    setAttachType(undefined);
  };

  const handleComment = (postId: string, e: React.FormEvent) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    addCommentToPost(postId, commentText.trim());
    setCommentText('');
  };

  return (
    <div className="max-w-[640px] mx-auto space-y-4">
      {/* Composer Card */}
      <form onSubmit={handlePost} className="lxp-card p-4 space-y-3">
        <div className="flex items-start gap-3">
          <Avatar initials={user.name} size="md" illustrated />
          <input
            type="text"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="What's on your mind?"
            className="flex-1 h-10 px-4 rounded-full bg-[#f1f2f5] dark:bg-[#1e1e1e] text-[13.5px] focus:outline-none focus:ring-2 focus:ring-[#1a5799]/40"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-gray-100 dark:border-neutral-700">
          <div className="flex items-center gap-2">
            {(
              [
                { label: 'Photo', icon: Image, color: 'text-[#28a745]' },
                { label: 'Video', icon: Video, color: 'text-[#dc3545]' },
                { label: 'Document', icon: FileText, color: 'text-[#1a5799]' },
              ] as const
            ).map(({ label, icon: Icon, color }) => (
              <button
                key={label}
                type="button"
                onClick={() => setAttachType(attachType === label ? undefined : label)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                  attachType === label
                    ? 'bg-blue-100 text-[#1a5799] dark:bg-blue-950/60 dark:text-[#3ea6ff]'
                    : 'hover:bg-gray-100 dark:hover:bg-[#333] text-[#495057] dark:text-gray-300'
                }`}
              >
                <Icon className={`w-4 h-4 ${color}`} />
                {label}
              </button>
            ))}
          </div>

          <button
            type="submit"
            disabled={!content.trim()}
            className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#1a5799] hover:bg-[#134276] disabled:opacity-40 text-white text-xs font-semibold"
          >
            <Send className="w-3.5 h-3.5" />
            Post
          </button>
        </div>
      </form>

      {/* Post Cards */}
      {wallPosts.map((post) => (
        <article key={post.id} className="lxp-card p-4 space-y-3">
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <Avatar
                initials={post.initials}
                color={post.avatarColor}
                size="md"
                illustrated={post.isOwn}
              />
              <div>
                <div className="text-[13.5px] font-bold text-[#333] dark:text-white leading-tight">
                  {post.author}
                </div>
                <div className="text-[11px] text-[#6c757d] dark:text-gray-400">
                  {post.role} • {post.time}
                </div>
              </div>
            </div>
            {post.isOwn && (
              <button
                type="button"
                onClick={() => deleteWallPost(post.id)}
                className="p-1.5 rounded hover:bg-red-50 dark:hover:bg-red-950/30 text-gray-400 hover:text-[#dc3545]"
                title="Delete post"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            )}
          </div>

          <p className="text-[13.5px] text-[#333] dark:text-gray-200 leading-relaxed">
            {post.content}
          </p>

          {post.attachmentImage && (
            <img
              src={post.attachmentImage}
              alt="Post attachment"
              className="w-full max-h-72 object-cover rounded-lg border border-gray-200 dark:border-neutral-700"
            />
          )}

          {post.attachmentType === 'Document' && post.attachmentName && (
            <div className="p-3 rounded-lg border border-gray-200 dark:border-neutral-700 bg-gray-50 dark:bg-[#222] flex items-center justify-between">
              <span className="inline-flex items-center gap-2 text-xs font-semibold">
                <FileText className="w-4 h-4 text-[#1a5799]" />
                {post.attachmentName}
              </span>
              <span className="text-[11px] font-semibold text-[#1a5799] dark:text-[#3ea6ff]">
                View Document
              </span>
            </div>
          )}

          <div className="pt-2 border-t border-gray-100 dark:border-neutral-700 flex items-center gap-5 text-xs font-semibold text-[#555] dark:text-gray-300">
            <button
              type="button"
              onClick={() => toggleLikePost(post.id)}
              className={`inline-flex items-center gap-1.5 hover:text-[#1a5799] ${
                post.likedByMe ? 'text-[#1a5799] dark:text-[#3ea6ff]' : ''
              }`}
            >
              <ThumbsUp className={`w-4 h-4 ${post.likedByMe ? 'fill-current' : ''}`} />
              {post.likes} Likes
            </button>

            <button
              type="button"
              onClick={() =>
                setOpenCommentId(openCommentId === post.id ? null : post.id)
              }
              className="inline-flex items-center gap-1.5 hover:text-[#1a5799]"
            >
              <MessageSquare className="w-4 h-4" />
              {post.comments.length} Comments
            </button>
          </div>

          {openCommentId === post.id && (
            <div className="space-y-2 pt-2">
              {post.comments.map((c) => (
                <div
                  key={c.id}
                  className="p-2.5 rounded-lg bg-[#f4f6f9] dark:bg-[#222] text-xs"
                >
                  <div className="flex items-center justify-between mb-0.5">
                    <span className="font-bold text-[#333] dark:text-white">{c.author}</span>
                    <span className="text-[10.5px] text-gray-400">{c.time}</span>
                  </div>
                  <p className="text-[#495057] dark:text-gray-300">{c.text}</p>
                </div>
              ))}
              <form onSubmit={(e) => handleComment(post.id, e)} className="flex gap-2">
                <input
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  placeholder="Write a comment..."
                  className="flex-1 h-8 px-3 rounded-full text-xs border border-gray-300 dark:border-neutral-600 bg-white dark:bg-[#1e1e1e]"
                />
                <button
                  type="submit"
                  className="px-3 h-8 rounded-full bg-[#1a5799] text-white text-xs font-semibold"
                >
                  Reply
                </button>
              </form>
            </div>
          )}
        </article>
      ))}
    </div>
  );
};
