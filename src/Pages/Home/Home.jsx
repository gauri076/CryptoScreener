import React, { useContext } from 'react'
import './Home.css'
import { CoinContext } from '../../Context/CoinContext'

const Home = () => {

    const {allCoin, currency} = useContext(CoinContext) 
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
        <div className='crypto-table'>
            <div className='table-layout'>
                <p>#</p>
                <p>Coins</p>
                <p>Price</p>
                <p style={{textAlign: 'center'}}>24H change</p>
                <p className='market-cap'>Market Cap</p>
            </div>
        </div>
        
    </div>
  )
}

export default Home