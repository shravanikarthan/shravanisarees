
import './App.css'

function App() {
  const collections = [
    { id: 1, name: "Silk Sarees", price: "₹5,999 onwards" },
    { id: 2, name: "Cotton Sarees", price: "₹1,999 onwards" },
    { id: 3, name: "Designer Sarees", price: "₹7,999 onwards" },
    { id: 4, name: "Wedding Sarees", price: "₹12,999 onwards" }
  ]

  return (
    <div className="container">
      <h1 className="title">Kaira collections</h1>
      <p className="subtitle">Traditional • Elegant • Affordable</p>

      <h2>Available Collections</h2>

      <div className="list">
        {collections.map((item) => (
          <div key={item.id} className="card">
            <h3>{item.name}</h3>
            <p>{item.price}</p>
            <button>View Collection</button>
          </div>
        ))}
      </div>
    </div>
  )
}
    

export default App
