import { Header } from "@/components/header/header"
import { HotelList } from "@/components/hotel-list/hotel-list"
import "./styles/app.scss"

function App() {
  return (
    <div className="app">
      <Header />
      <div className="app__body">
        <HotelList />
      </div>
    </div>
  )
}

export default App
