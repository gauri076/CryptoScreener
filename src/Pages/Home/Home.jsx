import React from 'react'
import './Home.css'

const Home = () => {
  return (
    <div className='home'>
        <div className='hero'>
            <h1>Largest Crypto MarketPlace</h1>
            <p>Welcome to the world's largest cryptocurrency marketplace.
                sign in to explore moroe about the cryptos.
            </p>

            <form >
                <input type="text" placeholder='search crypto.....'/>
                <button type='submit'>Search</button>
            </form>
        </div>
        
    </div>
  )
}

export default Home