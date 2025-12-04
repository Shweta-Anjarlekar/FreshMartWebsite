import './App.css';
import Navbar from './components/Navbar';
import Home from './components/Home';
import Categories from './components/Categories';
import Fruit from './components/Fruit';
import Vegetable from './components/Vegetable';
import DryFruits from './components/DryFruits';
import About from './components/About';
import Contact from './components/Contact';
import Cart from './components/Cart';
import Login from './components/Login';
import Register from './components/Register';
import Payment from './components/Payment';
import { Routes, Route } from 'react-router-dom';

function App() {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="categories" element={<Categories />}>
          <Route index element={<Fruit />} />
          <Route path="fruits" element={<Fruit />} />
          <Route path="vegetables" element={<Vegetable />} />
          <Route path="dryfruits" element={<DryFruits />} />
        </Route>
        <Route path="about" element={<About />} />
        <Route path="contact" element={<Contact />} />
        <Route path="cart" element={<Cart />} />
        <Route path="login" element={<Login />} />
        <Route path="register" element={<Register />} />
        <Route path="payment" element={<Payment />} />
      </Routes>
    </div>
  );
}

export default App;
