import React from 'react'
import { BrowserRouter, Routes, Route} from 'react-router-dom'
import PageA from './screens/PageA'
import PageB from './screens/PageB'
import PageC from './screens/PageC'

export default function App() {
  return (
    <>
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<PageA />} />
        <Route path='/pageb' element={<PageB />} />
        <Route path='/pagec' element={<PageC />} />
      </Routes>
    </BrowserRouter>
    </>
  )
}
