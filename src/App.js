import './App.css';
import Navbar from "./Pages/Navbar";
import Allroutes from "./components/Allroutes";

function App() {
  return (
    <div className="App">
      <div className="container">
          <Navbar />
          <Allroutes/>
          
        </div>
    </div>
  );
}

export default App;