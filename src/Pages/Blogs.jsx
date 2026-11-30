import React from "react";

function Blogs() {

  const blogs = [
    {
      id: 1,
      title: "Importance of Financial Planning",
      category: "Financial Planning",
      date: "28 November 2026",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f",
      description: "Learn how financial planning helps you manage money, achieve your goals and build a secure future."
    },
    {
      id: 2,
      title: "Smart Investment Strategies",
      category: "Investment",
      date: "25 November 2026",
      image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3",
      description: "Understand investment basics and different ways to plan your investments for long-term goals."
    },
    {
      id: 3,
      title: "Why Insurance is Important",
      category: "Insurance",
      date: "20 November 2026",
      image: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85",
      description: "Discover how insurance can help protect your family and provide financial security."
    },
    {
      id: 4,
      title: "Tips for Better Tax Planning",
      category: "Tax Planning",
      date: "15 November 2026",
      image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f",
      description: "Explore useful tax-planning concepts and learn how to organize your finances."
    },
    {
      id: 5,
      title: "How to Plan for Retirement",
      category: "Retirement",
      date: "10 November 2026",
      image: "https://images.unsplash.com/photo-1506784983877-45594efa4cbe",
      description: "Start preparing for your retirement with clear financial goals and long-term planning."
    },
    {
      id: 6,
      title: "Understanding Loan Options",
      category: "Loans",
      date: "5 November 2026",
      image: "https://images.unsplash.com/photo-1554224154-26032ffc0d07",
      description: "Learn about loan options, interest rates and important factors before borrowing."
    }
  ];

  return (
    <div className="blogs-container">

      <div className="blogs-heading">
        <h1>Our Blogs</h1>
        <p>
          Explore financial knowledge, tips and the latest insights.
        </p>
      </div>

      <div className="blogs-grid">

        {blogs.map((blog) => (
          <div className="blog-card" key={blog.id}>

            <img src={blog.image} alt={blog.title} />

            <div className="blog-content">

              <span className="blog-category">
                {blog.category}
              </span>

              <h2>{blog.title}</h2>

              <small>{blog.date}</small>

              <p>{blog.description}</p>

              <button
                onClick={() =>
                  alert("Full blog article coming soon!")
                }
              >
                Read More
              </button>

            </div>
          </div>
        ))}

      </div>

    </div>
  );
}

export default Blogs;