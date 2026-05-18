import Header from './components/Header'
import Card from './components/Card'
import Footer from './components/Footer'
import './App.css'

const App = () => {
  return(
    <div className="App">
      <Header />
      <main className="content">
        <Card />
        <Card />
        <Card />
      </main>
      <Footer />
    </div>    
  )
}

export default App;

