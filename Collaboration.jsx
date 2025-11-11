import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';

const Collaboration = ({ token }) => {
  const { workspaceId } = useParams();
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchComments();
  }, [workspaceId]);

  const fetchComments = async () => {
    try {
      const response = await axios.get(`${process.env.REACT_APP_API_URL}/workspaces/${workspaceId}/comments`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setComments(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching comments:', error);
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    try {
      await axios.post(
        `${process.env.REACT_APP_API_URL}/comments`,
        { workspace_id: parseInt(workspaceId), content: newComment },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setNewComment('');
      fetchComments();
    } catch (error) {
      console.error('Error posting comment:', error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-lg shadow-xl p-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Team Collaboration</h2>
          
          {loading ? (
            <div className="text-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600 mx-auto"></div>
            </div>
          ) : (
            <>
              <div className="space-y-4 mb-8">
                {comments.map((comment) => (
                  <div key={comment.id} className="border-l-4 border-indigo-500 pl-4 py-2 bg-gray-50">
                    <p className="text-gray-800">{comment.content}</p>
                    <p className="text-sm text-gray-500 mt-1">
                      {new Date(comment.created_at).toLocaleString()}
                    </p>
                  </div>
                ))}
              </div>

              <form onSubmit={handleSubmit} className="mt-6">
                <textarea
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  placeholder="Add a comment..."
                  rows={4}
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500"
                />
                <button
                  type="submit"
                  className="mt-2 bg-indigo-600 text-white px-6 py-2 rounded-md hover:bg-indigo-700"
                >
                  Post Comment
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Collaboration;
