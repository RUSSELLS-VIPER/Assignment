import React, { useState } from 'react'

export default function PasswordToogle() {
    const [showPassword, setShowPassword] = useState(false)

    const handleToogle = () => {
        setShowPassword(!showPassword)
    }
    return (
        <div>
            <h1>Password Visibility Toggle</h1>
            <input type={showPassword ? 'text' : 'password'} placeholder='Enter Password' />

            <button onClick={handleToogle} >{showPassword ? 'Hide' : 'show'}</button>
        </div>
    )
}
