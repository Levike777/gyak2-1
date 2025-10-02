import { Fejlec } from "./assets/components/Fejlec"
import { Lablec } from "./assets/components/Lablec"
import { Recept } from "./assets/components/Recept"

function App() {


  return (
    <>
     <Fejlec />
     <Recept />
     <Lablec author={"Oláh Levente Marcell"} date={"2024-10-02"} timeSpent={120} />

    </>
  )
}

export default App
