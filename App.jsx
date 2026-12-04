import { useEffect, useState } from 'react'
import './App.css'
import 'bootstrap/dist/css/bootstrap.css'

  function pobierzZapis() {
  const zapisanyTekst = localStorage.getItem('stopwatch')
  const dane = JSON.parse(zapisanyTekst || "null")
  if(dane){
    const przywroconeSekundy = dane.seconds ?? 0
    const przywroconeOkrazenia = dane.laps ?? []
    console.log(`Przywrócono: ${przywroconeSekundy} s, okrążenia: ${przywroconeOkrazenia.lenght}`)
    return {sekundy: przywroconeSekundy, okrążenia: przywroconeOkrazenia}
  };
  return {sekundy: 0, okrazenia: []}

}
function App() {
  const [seconds, setSeconds] = useState(() => JSON.parse(localStorage.getItem('stopwatch') || 'null')?.seconds ?? 0)
  const [stanPoczatkowy] = useState(pobierzZapis)
  const [czyDziala, setCzyDziala] = useState(false);
  const [okrazenia, setOkrazenia] = useState([stanPoczatkowy.okrazenia])
  const [sekundy, setSekundy] = useState(stanPoczatkowy.okrazenia)




  useEffect(() => {
    if(!czyDziala ) return
    const idInterwalu = setInterval(() => setSeconds((s) => s+1), 1000)
    return () => clearInterval(idInterwalu)
  }, [czyDziala])

  function zapisz(liczbaSekund, liczbaOkrazen){
    localStorage.setItem('stopwatch', JSON.stringify({ seconds: liczbaSekund, laps: liczbaOkrazen}))
  }

  function zatrzymaj(){
    setCzyDziala(false)
    zapisz(sekundy, okrazenia)
  }

  function zresetuj() {
    setCzyDziala(false)
    setSekundy(0)
    setOkrazenia([])
    console.log([])
    zapisz(0,[])
  }

  function dodajOkrazenie() {
    const noweOkrazenia = [...okrazenia, seconds]
    setOkrazenia(noweOkrazenia)
    console.log(noweOkrazenia)
    zapisz(sekundy, noweOkrazenia)
  }

  function wyczysc(){
    setCzyDziala(false)
    localStorage.removeItem('stopwatch')
    setOkrazenia([])
    setSekundy(0)
    console.log("Pamięć wyczyszczona")
  }



  

  return (
    <div>
      <h2>Stoper</h2>
      <h1>{seconds} s</h1>

      <div className="btn-group" role="group">
        <button type="button" className="btn btn-success" onClick={() => setCzyDziala(true)}>Start</button>
        <button type="button" className="btn btn-danger" disabled={!czyDziala} onClick={zatrzymaj}>Stop</button>
        <button type="button" className="btn btn-secondary" onClick={zresetuj}>Reset</button>
        <button type="button" className="btn btn-info" disabled={!czyDziala} onClick={dodajOkrazenie}>Okrążenie</button>
      </div>

      <p><button type="button" className="btn btn-outline-danger mt-3" onClick={wyczysc}>Wyczyść pamięć</button></p>

      <ol className="mt-3">
        {okrazenia.map((czasOkrazenia, indeks) => (
          <li key={indeks}>{czasOkrazenia} s</li>
        ))}
      </ol>
    </div>
  )
}

export default App
