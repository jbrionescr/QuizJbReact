import React from 'react'
import AdminDashboard from '../components/AdminDashboard'
import Menu from '../components/Menu'
import Pie from '../components/Pie'

function ViewAdmin() {
    return (
        <div>
            <Menu />
            <AdminDashboard />
            <Pie />
        </div>
    )
}

export default ViewAdmin