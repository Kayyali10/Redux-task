import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux'
import { store } from './redux/store.js'
import Header from './components/Header.jsx'  
import Counter from './components/Counter.jsx'
import Products from './components/Products.jsx'

import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>

    <Provider store={store}>

    <Header /> 
    <Products />
    
    </Provider>
    
  </StrictMode>,
)
