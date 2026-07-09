import React, { useState } from 'react';
import { Star, MessageSquare, Send, CheckCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface Review {
  name: string;
  rating: number;
  comment: string;
  date: string;
}

interface RatingSystemProps {
  itemId: string;
  initialReviews: Review[];
  initialRating: number;
  onRatingUpdate?: (newRating: number, updatedReviews: Review[]) => void;
}

export default function RatingSystem({ itemId, initialReviews, initialRating, onRatingUpdate }: RatingSystemProps) {
  const [reviews, setReviews] = useState<Review[]>(initialReviews);
  const [name, setName] = useState('');
  const [comment, setComment] = useState('');
  const [userRating, setUserRating] = useState(5);
  const [hoveredRating, setHoveredRating] = useState<number | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const averageRating = (reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length).toFixed(1);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !comment.trim()) return;

    const newReview: Review = {
      name: name.trim(),
      rating: userRating,
      comment: comment.trim(),
      date: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })
    };

    const updatedReviews = [newReview, ...reviews];
    setReviews(updatedReviews);
    const newAverage = Number((updatedReviews.reduce((acc, r) => acc + r.rating, 0) / updatedReviews.length).toFixed(1));

    if (onRatingUpdate) {
      onRatingUpdate(newAverage, updatedReviews);
    }

    setName('');
    setComment('');
    setUserRating(5);
    setShowForm(false);
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 3000);
  };

  return (
    <div className="bg-stone-50/50 border border-stone-100 p-4 rounded-xl mt-4" id={`rating-system-${itemId}`}>
      <div className="flex items-center justify-between mb-4">
        <div>
          <h4 className="text-sm font-serif font-semibold text-stone-800 flex items-center gap-1.5">
            <MessageSquare className="w-4 h-4 text-amber-700" />
            Taster Feedback
          </h4>
          <div className="flex items-center gap-1.5 mt-0.5">
            <div className="flex text-amber-500">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  className={`w-3.5 h-3.5 ${
                    star <= Math.round(Number(averageRating)) ? 'fill-amber-500 text-amber-500' : 'text-stone-300'
                  }`}
                />
              ))}
            </div>
            <span className="text-xs font-semibold text-stone-700">{averageRating} out of 5</span>
            <span className="text-stone-400 text-xs">({reviews.length} reviews)</span>
          </div>
        </div>

        <button
          onClick={() => setShowForm(!showForm)}
          className="text-xs font-semibold text-amber-800 hover:text-amber-950 underline cursor-pointer"
        >
          {showForm ? 'Cancel' : 'Write a Review'}
        </button>
      </div>

      <AnimatePresence>
        {showForm && (
          <motion.form
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            onSubmit={handleSubmit}
            className="space-y-3 bg-white p-4 rounded-lg border border-stone-100 mb-4 overflow-hidden"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-stone-700">Select Rating:</span>
              <div className="flex text-amber-500">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setUserRating(star)}
                    onMouseEnter={() => setHoveredRating(star)}
                    onMouseLeave={() => setHoveredRating(null)}
                    className="p-0.5 cursor-pointer transition-transform hover:scale-110"
                  >
                    <Star
                      className={`w-5 h-5 ${
                        star <= (hoveredRating ?? userRating) ? 'fill-amber-500 text-amber-500' : 'text-stone-300'
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3">
              <input
                type="text"
                placeholder="Your Name (e.g., Jean P.)"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-stone-50 border border-stone-200 rounded-lg p-2.5 text-xs focus:outline-none focus:border-amber-700 transition-colors"
                maxLength={40}
                required
              />
              <textarea
                placeholder="Share your tasting notes or brewing setup..."
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                className="w-full bg-stone-50 border border-stone-200 rounded-lg p-2.5 text-xs focus:outline-none focus:border-amber-700 transition-colors resize-none h-16"
                maxLength={200}
                required
              />
            </div>

            <button
              type="submit"
              className="w-full bg-amber-800 text-white font-medium py-1.5 px-3 rounded-lg text-xs hover:bg-amber-950 transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Submit Tasting Note</span>
            </button>
          </motion.form>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isSubmitted && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="p-3 bg-emerald-50 border border-emerald-100 text-emerald-800 text-xs rounded-lg flex items-center gap-2 mb-4"
          >
            <CheckCircle className="w-4 h-4 text-emerald-600" />
            <span>Thank you! Your tasting note has been logged and the average taster rating has been updated.</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Reviews List */}
      <div className="space-y-3 max-h-[160px] overflow-y-auto pr-1">
        {reviews.map((rev, idx) => (
          <div key={idx} className="bg-white p-3 rounded-lg border border-stone-100 shadow-2xs">
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs font-semibold text-stone-800">{rev.name}</span>
              <span className="text-[10px] text-stone-400 font-mono">{rev.date}</span>
            </div>
            <div className="flex text-amber-500 mb-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  className={`w-2.5 h-2.5 ${star <= rev.rating ? 'fill-amber-500 text-amber-500' : 'text-stone-200'}`}
                />
              ))}
            </div>
            <p className="text-stone-600 text-xs leading-relaxed">{rev.comment}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
