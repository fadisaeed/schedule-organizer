import './App.css'
import Footer from './components/Footer'
import Header from './components/Header'
import WorkerList from './components/WorkerList'
//rendering the main app
function App() {
  return (
    <>
    <Header/>
    <WorkerList/>
    <main className="container">
    </main>
    <Footer/>
    </>
  )
}


export default App