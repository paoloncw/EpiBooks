import MyNavbar from './components/MyNavbar.jsx'
import Welcome from './components/Welcome.jsx'
import BookList from './components/BookList.jsx'
import MyFooter from './components/MyFooter.jsx'

function App() {
  return (
    <>
      <MyNavbar />
      <main>
        <Welcome />
        <BookList />
      </main>
      <MyFooter />
    </>
  )
}

export default App
