import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { Upload, X, PlusCircle, Image as ImageIcon } from "lucide-react"; 
const API_URL = import.meta.env.VITE_API_URL;
const CreatePost = () => {
  const navigate = useNavigate(); // 2. Initialize it
  const [name, setName] = useState("");
  const [caption, setCaption] = useState("");
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(file);
      setPreview(URL.createObjectURL(file)); // Create local URL for preview
    }
  };

  const removeImage = () => {
    setImage(null);
    setPreview(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const formData = new FormData();
      formData.append("name", name);
      formData.append("caption", caption);
      if (image) formData.append("image", image);

      await axios.post(`${API_URL}/create-post`, formData);

    navigate("/feed");
      alert("Post created successfully ✅");
    } catch (error) {
      console.error(error);
      alert("Something went wrong ❌");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-100 flex justify-center items-center p-4">
      <div className="w-full max-w-md bg-zinc-900/50 border border-zinc-800 backdrop-blur-xl p-8 rounded-2xl shadow-2xl">
        
        <div className="flex items-center gap-3 mb-8">
          <div className="bg-indigo-600/20 p-2 rounded-lg">
            <PlusCircle className="text-indigo-500" size={24} />
          </div>
          <h2 className="text-2xl font-bold tracking-tight">New Post</h2>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* NAME INPUT */}
          <div>
            <label className="block text-sm font-medium text-zinc-400 mb-1.5">Author Name</label>
            <input
              type="text"
              placeholder="Who is posting?"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full p-3 bg-zinc-800/50 border border-zinc-700 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all placeholder:text-zinc-600"
              required
            />
          </div>

          {/* CAPTION INPUT */}
          <div>
            <label className="block text-sm font-medium text-zinc-400 mb-1.5">Caption</label>
            <textarea
              placeholder="Write something interesting..."
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
              rows="3"
              className="w-full p-3 bg-zinc-800/50 border border-zinc-700 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all placeholder:text-zinc-600 resize-none"
              required
            />
          </div>

          {/* IMAGE UPLOAD AREA */}
          <div className="relative">
            <label className="block text-sm font-medium text-zinc-400 mb-1.5">Media</label>
            
            {!preview ? (
              <label className="flex flex-col items-center justify-center w-full h-40 border-2 border-dashed border-zinc-700 rounded-xl cursor-pointer hover:bg-zinc-800/30 hover:border-zinc-500 transition-all">
                <div className="flex flex-col items-center justify-center pt-5 pb-6">
                  <Upload className="text-zinc-500 mb-2" size={28} />
                  <p className="text-xs text-zinc-500">Click to upload photo</p>
                </div>
                <input type="file" className="hidden" onChange={handleImageChange} accept="image/*" required />
              </label>
            ) : (
              <div className="relative rounded-xl overflow-hidden border border-zinc-700">
                <img src={preview} alt="Preview" className="w-full h-48 object-cover" />
                <button
                  type="button"
                  onClick={removeImage}
                  className="absolute top-2 right-2 p-1.5 bg-black/60 backdrop-blur-md rounded-full text-white hover:bg-red-500 transition-colors"
                >
                  <X size={16} />
                </button>
              </div>
            )}
          </div>

          {/* SUBMIT BUTTON */}
          <button
            type="submit"
            disabled={loading}
            className={`w-full py-3 px-4 rounded-xl font-semibold text-white transition-all transform active:scale-[0.98] flex justify-center items-center gap-2 ${
              loading 
              ? "bg-zinc-700 cursor-not-allowed" 
              : "bg-indigo-600 hover:bg-indigo-500 shadow-[0_0_20px_rgba(79,70,229,0.3)]"
            }`}
          >
            {loading ? (
              <>
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                <span>Publishing...</span>
              </>
            ) : (
              "Publish Post"
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreatePost;