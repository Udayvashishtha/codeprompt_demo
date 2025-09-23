import React, { useEffect, useState } from "react";
import axios from "axios";

export default function Archive() {
  const [reviews, setReviews] = useState([]); 
  const [loading, setLoading] = useState(true); 

  // Fetch reviews on component mount
  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const userId = localStorage.getItem("userId");
        const response = await axios.get(
          `http://localhost:9000/ai/reviews/${userId}`,
          { withCredentials: true }
        );
        setReviews(response.data.reviews || []);
      } catch (err) {
        console.error("Fetch reviews error:", err.response?.data || err.message);
        setReviews([]);
      } finally {
        setLoading(false);
      }
    };

    fetchReviews();
  }, []);

  // Delete all reviews
  const deleteAllReviews = async () => {
    try {
      const userId = localStorage.getItem("userId");
      const response = await axios.delete(
        `http://localhost:9000/ai/reviews/all/${userId}`,
        { withCredentials: true }
      );
      setReviews(response.data.reviews || []); // update state
      alert("All reviews deleted successfully!");
    } catch (err) {
      console.error("Delete all reviews error:", err.response?.data || err.message);
    }
  };

  // Delete a single review
 const deleteReview = async (reviewId) => {
  try {
  
    setReviews((prevReviews) =>
      prevReviews.filter((rev) => rev._id !== reviewId)
    );

    // Call backend to delete
    const userId = localStorage.getItem("userId");
    await axios.delete(
      `http://localhost:9000/ai/reviews/${userId}/${reviewId}`,
      { withCredentials: true }
    );

   
  } catch (err) {
    console.error("Delete review error:", err.response?.data || err.message);
  
    setReviews((prevReviews) => [...prevReviews]); 
    alert("Failed to delete review. Try again.");
  }
};


  if (loading) return <p>Loading reviews...</p>;

  return (
    <div className="archive">
      <h2>Your Saved Reviews</h2>

      <button
        onClick={deleteAllReviews}
        style={{
          background: "red",
          color: "white",
          padding: "8px 12px",
          border: "none",
          borderRadius: "4px",
          cursor: "pointer",
          marginBottom: "20px",
        }}
      >
        Delete All Reviews
      </button>
{reviews.map((rev) => (
  <li key={rev._id} style={{ marginBottom: "20px", listStyle: "none" }}>
    <div
      style={{
        background: "#f9f9f9",
        padding: "30px",
        borderRadius: "10px",
        marginLeft: "50px",
        boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
        borderLeft: "5px solid #ff7f50",
      }}
    >
      <p
        style={{
          whiteSpace: "pre-wrap",
          fontSize: "16px",
          color: "#333",
          marginBottom: "10px",
      
          marginLeft: "30px",
          lineHeight: "1.5",
        }}
      >
        {rev.text}
      </p>

      <small
        style={{
          color: "#777",
          fontSize: "12px",
          fontStyle: "italic",
        }}
      >
        {rev.createdAt
          ? new Date(rev.createdAt).toLocaleString()
          : "Date not available"}
      </small>
      <br />

      <button
        onClick={() => deleteReview(rev._id)}
        style={{
          background: "orange",
          color: "white",
          padding: "10px 10px",
          border: "none",
          borderRadius: "4px",
          cursor: "pointer",
          marginTop: "10px",
        }}
      >
        Delete
      </button>
    </div>
  </li>
))}

    </div>
  );
}
