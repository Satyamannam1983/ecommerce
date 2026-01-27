const { mockUserModel } = require("../config/db");

async function changeRole(req, res) {
    try {
        const { userId, role } = req.body;
        const currentUserId = req.user.userId;

        // Validate input
        if (!userId || !role) {
            return res.status(400).json({
                message: "User ID and role are required",
                success: false,
                error: true
            });
        }

        // Validate role values
        const validRoles = ['GENERAL', 'ADMIN'];
        if (!validRoles.includes(role)) {
            return res.status(400).json({
                message: "Invalid role. Must be 'GENERAL' or 'ADMIN'",
                success: false,
                error: true
            });
        }

        // Check if current user is admin
        const currentUser = await mockUserModel.findById(currentUserId);
        if (!currentUser || currentUser.role !== 'ADMIN') {
            return res.status(403).json({
                message: "Only admins can change user roles",
                success: false,
                error: true
            });
        }

        // Find the user to update
        const userToUpdate = await mockUserModel.findById(userId);
        if (!userToUpdate) {
            return res.status(404).json({
                message: "User not found",
                success: false,
                error: true
            });
        }

        // Update the user's role using global array
        const users = global.mockUsers || [];
        const userIndex = users.findIndex(u => u._id === userId);
        
        if (userIndex !== -1) {
            users[userIndex].role = role;
            users[userIndex].updatedAt = new Date().toISOString();
        }

        res.json({
            message: `User role changed to ${role} successfully`,
            success: true,
            error: false,
            data: {
                userId: userId,
                newRole: role,
                updatedUser: { ...userToUpdate, role, updatedAt: new Date().toISOString() }
            }
        });

    } catch (err) {
        res.status(500).json({
            message: err.message || "Internal server error",
            error: true,
            success: false
        });
    }
}

module.exports = changeRole;
