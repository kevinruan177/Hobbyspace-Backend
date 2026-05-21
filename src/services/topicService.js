const prisma = require('../prisma/client');
const { throwNotFound, throwForbidden } = require('../utils/errors');

const topicService = {
  async create(data, userId) {
    const { title, description, category } = data;

    const topic = await prisma.topic.create({
      data: {
        title,
        description,
        category,
        userId,
      },
      include: {
        user: {
          select: {
            id: true,
            name: true,
          },
        },
        _count: {
          select: {
            comments: true,
            likes: true,
          },
        },
      },
    });

    return this.formatTopic(topic);
  },

  async getAll(page = 1, limit = 10) {
    const skip = (page - 1) * limit;

    const [topics, total] = await Promise.all([
      prisma.topic.findMany({
        skip,
        take: limit,
        orderBy: {
          createdAt: 'desc',
        },
        include: {
          user: {
            select: {
              id: true,
              name: true,
            },
          },
          _count: {
            select: {
              comments: true,
              likes: true,
            },
          },
        },
      }),
      prisma.topic.count(),
    ]);

    return {
      topics: topics.map(this.formatTopic),
      pagination: {
        total,
        page,
        limit,
        pages: Math.ceil(total / limit),
      },
    };
  },

  async getById(id) {
    const topic = await prisma.topic.findUnique({
      where: { id },
      include: {
        user: {
          select: {
            id: true,
            name: true,
          },
        },
        _count: {
          select: {
            comments: true,
            likes: true,
          },
        },
      },
    });

    if (!topic) {
      throwNotFound('Topic not found');
    }

    return this.formatTopic(topic);
  },

  async update(id, data, userId) {
    const topic = await prisma.topic.findUnique({
      where: { id },
    });

    if (!topic) {
      throwNotFound('Topic not found');
    }

    if (topic.userId !== userId) {
      throwForbidden('You cannot update this topic');
    }

    const { title, description, category } = data;

    const updateData = {};
    if (title !== undefined) updateData.title = title;
    if (description !== undefined) updateData.description = description;
    if (category !== undefined) updateData.category = category;

    const updatedTopic = await prisma.topic.update({
      where: { id },
      data: updateData,
      include: {
        user: {
          select: {
            id: true,
            name: true,
          },
        },
        _count: {
          select: {
            comments: true,
            likes: true,
          },
        },
      },
    });

    return this.formatTopic(updatedTopic);
  },

  async delete(id, userId) {
    const topic = await prisma.topic.findUnique({
      where: { id },
    });

    if (!topic) {
      throwNotFound('Topic not found');
    }

    if (topic.userId !== userId) {
      throwForbidden('You cannot delete this topic');
    }

    await prisma.topic.delete({
      where: { id },
    });

    return { message: 'Topic deleted successfully' };
  },

  async like(topicId, userId) {
    const topic = await prisma.topic.findUnique({
      where: { id: topicId },
    });

    if (!topic) {
      throwNotFound('Topic not found');
    }

    const existingLike = await prisma.like.findUnique({
      where: {
        topicId_userId: {
          topicId,
          userId,
        },
      },
    });

    if (existingLike) {
      return { message: 'Already liked' };
    }

    await prisma.like.create({
      data: {
        topicId,
        userId,
      },
    });

    return { message: 'Topic liked successfully' };
  },

  async unlike(topicId, userId) {
    const like = await prisma.like.findUnique({
      where: {
        topicId_userId: {
          topicId,
          userId,
        },
      },
    });

    if (!like) {
      return { message: 'Like not found' };
    }

    await prisma.like.delete({
      where: {
        topicId_userId: {
          topicId,
          userId,
        },
      },
    });

    return { message: 'Like removed successfully' };
  },

  formatTopic(topic) {
    return {
      id: topic.id,
      title: topic.title,
      description: topic.description,
      category: topic.category,
      userId: topic.userId,
      author: topic.user,
      commentsCount: topic._count.comments,
      likesCount: topic._count.likes,
      createdAt: topic.createdAt,
      updatedAt: topic.updatedAt,
    };
  },
};

module.exports = topicService;
