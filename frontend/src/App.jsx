import { AddBook } from "./components/AddBook"
import { AllBook } from "./components/AllBook"
import { BookByAuthor } from "./components/BookByAuthor"
import { BookDetails } from "./components/BookDetails"


function App() {
  return (
    <>
    <AddBook />
    <AllBook />
    <BookDetails title="Shoe Dog"/>
    <BookByAuthor author="James Clear"/>
    </>
  )
}

export default App
