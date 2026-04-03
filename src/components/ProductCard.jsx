export default function ProductCard({ p, onAdd }) {
  return (
    <div style={{
      width: "250px",
      background: "white",
      padding: "10px",
      borderRadius: "10px",
      boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
      margin: "10px"
    }}>
      
      <img 
        src={p.image} 
        alt={p.title} 
        style={{
          width:"250px", 
        
          height: "150px",
          objectFit: "cover",
          borderRadius: "8px"
        }}
      />

      <h3>{p.title}</h3>
      <p style={{ color: "gray" }}>{p.category}</p>
      <p><b>₹{p.price}</b></p>

      <button 
        onClick={() => onAdd(p)}
        style={{
          width: "100%",
          padding: "8px",
          background: "#3b82f6",
          color: "white",
          border: "none",
          borderRadius: "6px"
        }}
      >
        Add to Cart
      </button>

    </div>
  );
}