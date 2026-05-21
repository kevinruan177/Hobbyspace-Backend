const prisma = require('../prisma/client');
const { throwNotFound } = require('../utils/errors');

const commentService = {
  async create(topicId, data, userId) {
    const { content } = data;

    // Verify topic exists
    const topic = await prisma.topic.findUnique({
      where: { id: topicId },
    });

    if (!topic) {
      throwNotFound('Topic not found');
    }

    const comment = await prisma.comment.create({
      data: {
        content,
        topicId,
        userId,
      },
      include: {
        user: {
          select: {
            id: true,
            name: true,
          },
        },
      },
    });

    return this.formatComment(comment);
  },

  async getByTopicId(topicId, page = 1, limit = 10) {
    // Verify topic exists
    const topic = await prisma.topic.findUnique({
      where: { id: topicId },
    });

    if (!topic) {
      throwNotFound('Topic not found');
    }

    const skip = (page - 1) * limit;

    const [comments, total] = await Promise.all([
      prisma.comment.findMany({
        where: { topicId },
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
        },
      }),
      prisma.comment.count({
        where: { topicId },
      }),
    ]);

    return {
      comments: comments.map(this.formatComment),
      pagination: {
        total,
        page,
        limit,
        pages: Math.ceil(total / limit),
      },
    };
  },

  formatComment(comment) {
    return {
      id: comment.id,
      content: comment.content,
      topicId: comment.topicId,
      userId: comment.userId,
      author: comment.user,
      createdAt: comment.createdAt,
      updatedAt: comment.updatedAt,
    };
  },
};

module.exports = commentService;
