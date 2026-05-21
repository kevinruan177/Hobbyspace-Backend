const prisma = require('../prisma/client');
const { throwNotFound } = require('../utils/errors');

const userService = {
  async getProfile(userId) {
    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        name: true,
        email: true,
        interests: true,
        createdAt: true,
      },
    });

    if (!user) {
      throwNotFound('User not found');
    }

    return user;
  },

  async getUserById(userId) {
    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        name: true,
        email: true,
        interests: true,
        createdAt: true,
      },
    });

    if (!user) {
      throwNotFound('User not found');
    }

    return user;
  },

  async updateProfile(userId, data) {
    const { name, interests } = data;

    const updateData = {};

    if (name !== undefined) {
      updateData.name = name;
    }

    if (interests !== undefined) {
      updateData.interests = interests;
    }

    const user = await prisma.user.update({
      where: { id: userId },
      data: updateData,
      select: {
        id: true,
        name: true,
        email: true,
        interests: true,
        createdAt: true,
      },
    });

    return user;
  },

  async getUsersCount() {
    return prisma.user.count();
  },
};

module.exports = userService;
