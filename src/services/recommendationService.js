const prisma = require('../prisma/client');

const recommendationService = {
  async getRecommendations(userId, limit = 10) {
    // Get user's interests
    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: {
        interests: true,
      },
    });

    if (!user || user.interests.length === 0) {
      // Return latest topics if no interests
      return this.getLatestTopics(userId, limit);
    }

    // Get topics matching user's interests
    const topics = await prisma.topic.findMany({
      where: {
        category: {
          in: user.interests,
        },
        userId: {
          not: userId, // Exclude user's own topics
        },
      },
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
    });

    if (topics.length < limit) {
      // If we don't have enough topics, add latest ones
      const additionalTopics = await this.getLatestTopics(
        userId,
        limit - topics.length
      );
      return [...topics.map(this.formatTopic), ...additionalTopics];
    }

    return topics.map(this.formatTopic);
  },

  async getLatestTopics(userId, limit) {
    const topics = await prisma.topic.findMany({
      where: {
        userId: {
          not: userId,
        },
      },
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
    });

    return topics.map(this.formatTopic);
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

module.exports = recommendationService;
