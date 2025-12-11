import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Header from '../Layouts/Header'
import Counter from '../Pages/Counter'
import FAQ from '../Pages/FAQ'
import QuizApp from '../Pages/Quiz'
import PasswordToogle from '../Pages/PasswordToogle'
import LikeButton from '../Pages/LikeButton'

const AppRoutes = () => {
    return (
        <BrowserRouter>
            <Header />
            <Routes>
                <Route path='/' element={<Counter />} />
                <Route path='/task-2' element={<FAQ />} />
                <Route path='/task-3' element={<LikeButton />} />
                <Route path='/task-4' element={<PasswordToogle />} />
                <Route path='/task-5' element={<QuizApp />} />
            </Routes>
        </BrowserRouter>
    )
}

export default AppRoutes