import { use, useEffect, useState } from 'react'
import './App.css'
import axios from 'axios'

const baseUrl = 'https://pokeapi.co/api/v2/pokemon-species/'

const publicApi = axios.create({baseURL: baseUrl})

function App() {
  const [pokemonNumber, setPokemonNumber] = useState('1')
  const [pokemon, setPokemon] = useState('')
  const [flavorText, setFlavorText] = useState('')
  const [color, setColor] = useState('')
  const [rate, setRate] = useState('')
  const [happiness, setHappiness] = useState('')
  const [getImage, setGetImage] = useState('')

  const handleInputChange = (event) => {
    setPokemonNumber(event.target.value);
  };

  const handleImageChange = (event) => {
    setGetImage(event.target.value);
  };

  useEffect(()=> {2
    const requisitionApi = async ()=>{
      const responseApi = await publicApi.get(pokemonNumber);
      setPokemon(responseApi.data.name)
      setFlavorText(responseApi.data.flavor_text_entries[0].flavor_text)
      setColor(responseApi.data.color.name)
      setRate(responseApi.data.capture_rate)
      setHappiness(responseApi.data.base_happiness)
    }
    requisitionApi();
  }, [pokemonNumber])

    return (
      <>
        <div className="container">
    <div className="modal">
        <h1>{pokemon}</h1>

        <div className='replace'>
        {pokemonNumber == "1" &&(
          <div className="pkm" onChange={handleImageChange}>
            <img src="https://www.pokemon.com/static-assets/content-assets/cms2/img/pokedex/full/001.png" alt="" />
          </div>
        )}
        {pokemonNumber == "2" &&(
          <div className="pkm" onChange={handleImageChange}>
            <img src="https://www.pokemon.com/static-assets/content-assets/cms2/img/pokedex/full/002.png" alt="" />
          </div>
        )}
        {pokemonNumber == "3" &&(
          <div className="pkm" onChange={handleImageChange}>
            <img src="https://www.pokemon.com/static-assets/content-assets/cms2/img/pokedex/full/003.png" alt="" />
          </div>
        )}
        {pokemonNumber == "4" &&(
          <div className="pkm" onChange={handleImageChange}>
            <img src="https://www.pokemon.com/static-assets/content-assets/cms2/img/pokedex/full/004.png" alt="" />
          </div>
        )}
        {pokemonNumber == "5" &&(
          <div className="pkm" onChange={handleImageChange}>
            <img src="https://www.pokemon.com/static-assets/content-assets/cms2/img/pokedex/full/005.png" alt="" />
          </div>
        )}
        {pokemonNumber == "6" &&(
          <div className="pkm" onChange={handleImageChange}>
            <img src="https://www.pokemon.com/static-assets/content-assets/cms2/img/pokedex/full/006.png" alt="" />
          </div>
        )}
        <div className='content'>

        <h3>{flavorText}</h3>
      <div className="info">
            <div class="stat-item">
              <span class="label">Cor</span>
              <span class="value">{color}</span>
            </div>

            <div class="stat-item">
              <span class="label">Categoria</span>
              <span class="value">Comum</span>
            </div>

            <div class="stat-item">
              <span class="label">Felicidade</span>
              <span class="value">{happiness}</span>
            </div>

            <div class="stat-item">
              <span class="label">Catch-Rate</span>
              <span class="value">{rate}</span>
            </div>

            <div class="stat-item full-width">
              <span class="label">Sexo</span>
              <div class="icons">♂ ♀</div>
            </div>
        </div>
          <div>
            <input type="number" value={pokemonNumber} onChange={handleInputChange} className='pesquisa'/>
          </div>
        </div> 
      </div>
    </div>
    </div>
      </>
  )
}
export default App