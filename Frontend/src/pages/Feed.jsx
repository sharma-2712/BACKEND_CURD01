import React, { useEffect, useState } from "react";
import axios from "axios";
import { Edit2, Trash2, Save, X, Clock, User } from "lucide-react"; // npm install lucide-react
const Feed = () => {
  const [posts, setPosts] = useState([]);
  const [editId, setEditId] = useState(null);
  const [editName, setEditName] = useState("");
  const [editCaption, setEditCaption] = useState("");
  const [editImage, setEditImage] = useState(null);
  const [loading, setLoading] = useState(true);
  const API_URL = import.meta.env.VITE_API_URL;

  const fetchPosts = async () => {
    try {
      const res = await axios.get("http://localhost:3000/posts");
      setPosts(res.data.posts);
    } catch (err) {
      console.error("Failed to fetch posts", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this post?")) {
      await axios.delete(`http://localhost:3000/posts/${id}`);
      fetchPosts();
    }
  };

  const handleEditClick = (post) => {
    setEditId(post._id);
    setEditName(post.name);
    setEditCaption(post.caption);
  };

  const handleUpdate = async (id) => {
    const formData = new FormData();
    formData.append("name", editName);
    formData.append("caption", editCaption);
    if (editImage) formData.append("image", editImage);

    await axios.put(`${API_URL}/posts/${id}`, formData);
    setEditId(null);
    setEditImage(null);
    fetchPosts();
  };

  if (loading) return <div className="min-h-screen bg-black text-white flex items-center justify-center">Loading Feed...</div>;

  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-100 p-6 md:p-10">
      <div className="max-w-6xl mx-auto">
        <header className="flex justify-between items-center mb-10">
          <h1 className="text-4xl font-extrabold tracking-tight bg-linear-to-r from-white to-zinc-500 bg-clip-text text-transparent">
            Community Feed
          </h1>
          <span className="bg-zinc-800 text-zinc-400 px-3 py-1 rounded-full text-sm border border-zinc-700">
            {posts.length} Posts
          </span>
        </header>

        {posts.length === 0 ? (
          <div className="text-center py-20 border-2 border-dashed border-zinc-800 rounded-3xl">
            <p className="text-zinc-500">No posts found. Be the first to share something!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post) => (
              <div 
                key={post._id} 
                className="group bg-zinc-900/40 border border-zinc-800 rounded-2xl overflow-hidden hover:border-zinc-600 transition-all duration-300 shadow-xl"
              >
                {/* IMAGE SECTION */}
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60" />
                </div>

                {/* CONTENT SECTION */}
                <div className="p-5">
                  {editId === post._id ? (
                    <div className="space-y-3">
                      <input
                        value={editName}
                        onChange={(e) => setEditName(e.target.value)}
                        className="w-full bg-zinc-800 border border-zinc-700 p-2 rounded-lg text-sm outline-none focus:ring-1 focus:ring-indigo-500"
                        placeholder="Author name"
                      />
                      <textarea
                        value={editCaption}
                        onChange={(e) => setEditCaption(e.target.value)}
                        className="w-full bg-zinc-800 border border-zinc-700 p-2 rounded-lg text-sm outline-none focus:ring-1 focus:ring-indigo-500 resize-none"
                        rows="2"
                      />
                      <input
                        type="file"
                        onChange={(e) => setEditImage(e.target.files[0])}
                        className="text-xs text-zinc-500"
                      />
                      <div className="flex gap-2 pt-2">
                        <button
                          onClick={() => handleUpdate(post._id)}
                          className="flex-1 bg-indigo-600 hover:bg-indigo-500 py-2 rounded-lg text-xs font-bold flex items-center justify-center gap-1"
                        >
                          <Save size={14} /> Save
                        </button>
                        <button
                          onClick={() => setEditId(null)}
                          className="flex-1 bg-zinc-700 hover:bg-zinc-600 py-2 rounded-lg text-xs font-bold flex items-center justify-center gap-1"
                        >
                          <X size={14} /> Cancel
                        </button>
                      </div>
                    </div>
                  ) : (
                    <>
                      <div className="flex justify-between items-start mb-2">
                        <div className="flex items-center gap-2 text-indigo-400 font-medium text-sm">
                          <User size={14} />
                          <span>{post.name}</span>
                        </div>
                        <div className="flex gap-3 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button 
                            onClick={() => handleEditClick(post)}
                            className="text-zinc-400 hover:text-white transition-colors"
                          >
                            <Edit2 size={16} />
                          </button>
                          <button 
                            onClick={() => handleDelete(post._id)}
                            className="text-zinc-400 hover:text-red-400 transition-colors"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </div>

                      <p className="text-zinc-300 leading-relaxed mb-4 line-clamp-2">
                        {post.caption}
                      </p>

                      <div className="flex items-center gap-1.5 text-zinc-500 text-xs pt-4 border-t border-zinc-800">
                        <Clock size={12} />
                        {new Date(post.createdAt).toLocaleDateString(undefined, {
                          month: 'short', day: 'numeric', year: 'numeric'
                        })}
                      </div>
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Feed;