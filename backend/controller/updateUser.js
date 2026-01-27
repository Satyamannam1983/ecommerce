const { mockUserModel } = require("../config/db")

async function updateUser(req, res) {
    try {
        const sessionUser = req.user.userId
        const { userId, email, name, role } = req.body

        // Check if the current user is an admin
        const currentUser = await mockUserModel.findById(sessionUser)
        if (!currentUser || currentUser.role !== 'ADMIN') {
            return res.status(403).json({
                message: "Only admins can update user roles",
                success: false,
                error: true
            })
        }

        // Find the user to update
        const userToUpdate = await mockUserModel.findById(userId)
        if (!userToUpdate) {
            return res.status(404).json({
                message: "User not found",
                success: false,
                error: true
            })
        }

        // Update user role
        const payload = {
            ...(email && { email: email }),
            ...(name && { name: name }),
            ...(role && { role: role }),
            updatedAt: new Date()
        }

        // For mock database, we need to manually update
        const users = require('../config/db').users || []
        const userIndex = users.findIndex(u => u._id === userId)
        
        if (userIndex !== -1) {
            users[userIndex] = { ...users[userIndex], ...payload }
        }

        res.json({
            data: { ...userToUpdate, ...payload },
            message: "User role updated successfully",
            success: true,
            error: false
        })
    } catch (err) {
        res.status(400).json({
            message: err.message || err,
            error: true,
            success: false
        })
    }
}

module.exports = updateUser
