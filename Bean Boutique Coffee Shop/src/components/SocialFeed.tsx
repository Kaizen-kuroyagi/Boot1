import React, { useState } from 'react';
import { Heart, MessageSquare, Send, Sparkles, User, Image as ImageIcon } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { SOCIAL_POSTS } from '../data';
import { SocialPost } from '../types';

export default function SocialFeed() {
  const [posts, setPosts] = useState<SocialPost[]>(SOCIAL_POSTS);
  const [author, setAuthor] = useState('');
  const [content, setContent] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleLike = (id: string) => {
    setPosts(posts.map(post => {
      if (post.id === id) {
        const hasLiked = !post.hasLiked;
        return {
          ...post,
          likes: hasLiked ? post.likes + 1 : post.likes - 1,
          hasLiked
        };
      }
      return post;
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!author.trim() || !content.trim()) return;

    setIsSubmitting(true);

    setTimeout(() => {
      const newPost: SocialPost = {
        id: `custom-${Date.now()}`,
        username: `@${author.trim().toLowerCase().replace(/\s+/g, '_')}`,
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80', // Beautiful default customer avatar
        content: content.trim(),
        likes: 1,
        hasLiked: true,
        commentsCount: 0,
        timestamp: 'Just now',
        isSimulated: true
      };

      setPosts([newPost, ...posts]);
      setAuthor('');
      setContent('');
      setIsSubmitting(false);
    }, 600);
  };

  return (
    <div className="bg-white rounded-2xl border border-stone-200/80 p-5 md:p-6 shadow-sm" id="social-feed-widget">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <span className="text-amber-700 text-xs font-semibold uppercase tracking-wider px-2 py-1 bg-amber-50 rounded-md">Live Social Widget</span>
          <h3 className="text-xl font-serif text-stone-800 mt-2 font-semibold">#BeanBoutique Buzz</h3>
          <p className="text-stone-500 text-sm">See what our roasting community is saying live on social channels.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* Post Composition Form */}
        <div className="lg:col-span-2 bg-stone-50/50 border border-stone-100 p-5 rounded-xl h-fit">
          <h4 className="font-serif font-semibold text-stone-800 mb-3 flex items-center gap-1.5">
            <Sparkles className="w-4.5 h-4.5 text-amber-700" />
            Join the Conversation
          </h4>
          <p className="text-xs text-stone-500 mb-4">Post your coffee tasting reviews, setup photos, or class experiences with our community.</p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="handle-input" className="block text-xs font-semibold text-stone-600 mb-1.5">Your Handle</label>
              <div className="relative">
                <span className="absolute left-3 top-2.5 text-stone-400 font-mono text-sm">@</span>
                <input
                  id="handle-input"
                  type="text"
                  placeholder="coffee_enthusiast"
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  className="w-full bg-white border border-stone-200 rounded-lg py-2 pl-7 pr-3 text-sm focus:outline-none focus:border-amber-700 font-mono transition-colors"
                  maxLength={20}
                  required
                />
              </div>
            </div>

            <div>
              <label htmlFor="content-input" className="block text-xs font-semibold text-stone-600 mb-1.5">What\'s Brewing?</label>
              <textarea
                id="content-input"
                placeholder="Drinking the Sumatran Tigerwood dark roast today! Rich notes of dark cocoa..."
                value={content}
                onChange={(e) => setContent(e.target.value)}
                className="w-full bg-white border border-stone-200 rounded-lg p-3 text-sm focus:outline-none focus:border-amber-700 transition-colors resize-none h-24"
                maxLength={280}
                required
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting || !author || !content}
              className="w-full bg-amber-800 text-white font-medium py-2 px-4 rounded-lg text-sm hover:bg-amber-950 transition-colors flex items-center justify-center gap-2 disabled:bg-stone-200 disabled:text-stone-400 cursor-pointer"
            >
              {isSubmitting ? (
                <>
                  <div className="w-4 h-4 border-2 border-stone-400 border-t-white rounded-full animate-spin"></div>
                  <span>Brewing Post...</span>
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  <span>Publish to Buzz</span>
                </>
              )}
            </button>
          </form>
        </div>

        {/* Live Scroll Feed */}
        <div className="lg:col-span-3 space-y-4 max-h-[440px] overflow-y-auto pr-1">
          <AnimatePresence initial={false}>
            {posts.map((post) => (
              <motion.div
                key={post.id}
                initial={post.isSimulated ? { opacity: 0, y: -20, height: 0 } : { opacity: 1 }}
                animate={{ opacity: 1, y: 0, height: 'auto' }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                className="bg-white border border-stone-200/60 rounded-xl p-4 hover:border-amber-700/20 hover:shadow-sm transition-all duration-200"
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2.5">
                    <img
                      src={post.avatar}
                      alt={post.username}
                      className="w-8 h-8 rounded-full object-cover border border-stone-100"
                      referrerPolicy="no-referrer"
                    />
                    <div>
                      <span className="font-mono text-xs font-semibold text-stone-800 block">{post.username}</span>
                      <span className="text-[10px] text-stone-400 block">{post.timestamp}</span>
                    </div>
                  </div>
                  {post.isSimulated && (
                    <span className="bg-amber-100 text-amber-800 text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded flex items-center gap-1">
                      <Sparkles className="w-2.5 h-2.5" />
                      Simulated Live
                    </span>
                  )}
                </div>

                <p className="text-stone-700 text-sm leading-relaxed mb-3 whitespace-pre-wrap">{post.content}</p>

                {post.image && (
                  <div className="mb-3 rounded-lg overflow-hidden border border-stone-100 max-h-48">
                    <img
                      src={post.image}
                      alt="Social community upload"
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                )}

                <div className="flex items-center gap-4 text-xs text-stone-400 border-t border-stone-50 pt-2.5">
                  <button
                    onClick={() => handleLike(post.id)}
                    className={`flex items-center gap-1 hover:text-rose-600 transition-colors cursor-pointer ${
                      post.hasLiked ? 'text-rose-600 font-medium' : ''
                    }`}
                  >
                    <Heart className={`w-4 h-4 ${post.hasLiked ? 'fill-rose-600' : ''}`} />
                    <span>{post.likes}</span>
                  </button>
                  <div className="flex items-center gap-1 hover:text-amber-800 transition-colors">
                    <MessageSquare className="w-4 h-4" />
                    <span>{post.commentsCount}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
