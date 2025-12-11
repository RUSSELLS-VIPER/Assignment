import React from 'react'
import { Link } from 'react-router-dom'

const Header = () => {
    return (
        <div style={{ padding: "10px 0", backgroundColor: "#f5f5f5" }}>
            <nav>
                <ul style={{
                    display: "flex",
                    gap: "20px",
                    listStyle: "none",
                    margin: 0,
                    padding: 0,
                    justifyContent: "center"
                }}>
                    <li><Link style={{ textDecoration: "none", color: "#333", fontSize: "16px" }} to='/'>Task 1</Link></li>
                    <li><Link style={{ textDecoration: "none", color: "#333", fontSize: "16px" }} to='/task-2'>Task 2</Link></li>
                    <li><Link style={{ textDecoration: "none", color: "#333", fontSize: "16px" }} to='/task-3'>Task 3</Link></li>
                    <li><Link style={{ textDecoration: "none", color: "#333", fontSize: "16px" }} to='/task-4'>Task 4</Link></li>
                    <li><Link style={{ textDecoration: "none", color: "#333", fontSize: "16px" }} to='/task-5'>Task 5</Link></li>
                </ul>
            </nav>
        </div>
    )
}

export default Header
