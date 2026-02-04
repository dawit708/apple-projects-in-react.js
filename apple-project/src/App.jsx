import React from 'react'
import Header from './components/Header'
import Mackbook from './components/Mackbook';
import Iphone11 from './components/Iphone11';
import Iphone12 from './components/iphone12';
import Watch from './components/Watch';
import Servants from './components/Servants'; 
import Ipad from './components/Ipad';
import Footer from './components/Footer';
 function App() {
  return (
    <div>
      <Header />
      <Mackbook/>
      <Iphone11/>
      <Iphone12/>
      <Watch/>
      <Servants/>
      <Ipad/>
      <Footer />
    </div>
  )
}
export default App;