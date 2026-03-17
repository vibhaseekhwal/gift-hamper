import React from "react";
import blogImg1 from "../assets/imgblog.jpg";
import blogImg2 from "../assets/imgblog1.jpg";

const Blogs = () => {
  const blogPosts = [
    {
      id: 1,
      image: blogImg1,
      title: "Useful Gifts For Indian Mom - 2023",
      author: "happygifts",
      date: "Mar 27, 2023",
      description: "HappyGifts covered if you are having trouble selecting the ideal present for your Indian mother. Here are a few useful gifts for Indian mom she will adore."
    },
    {
      id: 2,
      image: blogImg2,
      title: "8 Creative Birthday Gift Hampers Ideas for Every Personality",
      author: "happygifts",
      date: "Mar 12, 2023",
      description: "Discover 8 creative birthday gift hampers ideas for every personality! Our guide has unique and fun-filled ideas to make any birthday special."
    }
  ];

  return (
    <div className="min-h-screen bg-white font-sans text-gray-800">
      <main className="max-w-7xl mx-auto px-6 py-16 text-center">
        <h1 className="text-3xl md:text-4xl tracking-[0.2em] font-light mb-4 uppercase text-[#333]">Blogs</h1>
        <p className="text-gray-500 font-light tracking-wide mb-16 italic">
          Checkout our blogs for latest & useful information of gifting industry
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 text-left">
          {blogPosts.map((post) => (
            <div key={post.id} className="group cursor-pointer">
              <div className="overflow-hidden rounded-[2.5rem] mb-6 aspect-[16/10]">
                <img src={post.image} alt={post.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
              </div>
              <h2 className="text-2xl font-light text-[#cc8b86] leading-tight mb-4">{post.title}</h2>
              <div className="flex items-center space-x-2 text-[13px] text-gray-400 mb-4 font-light uppercase tracking-wider">
                <span>By: {post.author}</span>
                <span>•</span>
                <span>Post on: {post.date}</span>
              </div>
              <p className="text-gray-500 leading-relaxed font-light text-[15px]">{post.description}</p>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default Blogs;