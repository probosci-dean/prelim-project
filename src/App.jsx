import ProductCard from "./ProductCard";

function App(){

  const stock = 
  [
    {
      id: 1,
      image: "./ref.jpg",
      name: "Intel Smart Refrigerator",
      price: "₱7000",
      description: "Energy-efficient fridge with touch screen controls and WiFi connectivity.",
    },
    {
      id: 2,
      image: "./oven.jpg",
      name: "NVIDIA Microwave Oven 32 GB RAM",
      price: "₱600",
      description: "Compact microwave oven with quick-heat technology and multiple presets.",
    },
    {
      id: 3,
      image: "./aircon.jpg",
      name: "Air Conditioner USB Rechargeable",
      price: "₱500",
      description: "Split-type AC with remote control and eco-friendly cooling system.",
    },
    {
      id: 4,
      image: "blender.jpg",
      name: "BLNDR Blender Infinite Turbo Speed",
      price: "₱300",
      description: "High-speed blender perfect for smoothies, sauces, and frozen drinks.",
    },
    {
      id: 5,
      image: "./coffeemaker.jpg",
      name: "RTX Coffee Maker",
      price: "₱200",
      description: "Unlike someone who can turn water to wine, this magically converts water to coffee.",
    },
    {
      id: 6,
      image: "./kettle.png",
      name: "NT-R2D2 Electric Kettle",
      price: "₱100",
      description: "1.7L stainless steel kettle with auto shut-off and boil-dry protection.",
    },
    {
      id: 7,
      image: "./washingmachine.jpg",
      name: "KLEEN Washing Machine w/ Dryer",
      price: "₱350",
      description: "Front-load washer with 10 wash cycles and water-saving technology.",
    },
    {
      id: 8,
      image: "./vacuum.jpg",
      name: "SU-Y0P Vacuum Cleaner",
      price: "₱100",
      description: "Bagless vacuum cleaner with HEPA filter and strong suction power.",
    },
    
  ];

  const listProducts = stock.map(products => <ProductCard key={products.id} product={products}/>);

  return(
    <div className="grid">
      {listProducts}
    </div>
  )
}

export default App;