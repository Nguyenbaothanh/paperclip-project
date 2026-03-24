import type { FastifyInstance } from 'fastify';
import bcrypt from 'bcrypt';
import { prisma } from '@owlspire/database';

const SALT_ROUNDS = 12;
const ACCESS_TOKEN_TTL = '15m';
const REFRESH_TOKEN_TTL_MS = 7 * 24 * 60 * 60 * 1000; // 7 days

export async function authRoutes(app: FastifyInstance) {
  // POST /auth/signup
  app.post<{
    Body: { email: string; password: string; name?: string };
  }>(
    '/auth/signup',
    {
      schema: {
        body: {
          type: 'object',
          required: ['email', 'password'],
          properties: {
            email: { type: 'string', format: 'email' },
            password: { type: 'string', minLength: 8 },
            name: { type: 'string' },
          },
        },
      },
    },
    async (request, reply) => {
      const { email, password, name } = request.body;

      const existing = await prisma.user.findUnique({ where: { email } });
      if (existing) {
        return reply.conflict('Email already in use');
      }

      const hashed = await bcrypt.hash(password, SALT_ROUNDS);

      const user = await prisma.user.create({
        data: { email, password: hashed, name },
        select: { id: true, email: true, name: true, createdAt: true },
      });

      const accessToken = app.jwt.sign({ sub: user.id }, { expiresIn: ACCESS_TOKEN_TTL });

      const expiresAt = new Date(Date.now() + REFRESH_TOKEN_TTL_MS);
      const session = await prisma.session.create({
        data: { userId: user.id, token: app.jwt.sign({ sub: user.id, type: 'refresh' }, { expiresIn: '7d' }), expiresAt },
      });

      return reply.code(201).send({
        user,
        accessToken,
        refreshToken: session.token,
      });
    }
  );

  // POST /auth/login
  app.post<{
    Body: { email: string; password: string };
  }>(
    '/auth/login',
    {
      schema: {
        body: {
          type: 'object',
          required: ['email', 'password'],
          properties: {
            email: { type: 'string' },
            password: { type: 'string' },
          },
        },
      },
    },
    async (request, reply) => {
      const { email, password } = request.body;

      const user = await prisma.user.findUnique({ where: { email } });
      if (!user) {
        return reply.unauthorized('Invalid credentials');
      }

      const valid = await bcrypt.compare(password, user.password);
      if (!valid) {
        return reply.unauthorized('Invalid credentials');
      }

      const accessToken = app.jwt.sign({ sub: user.id }, { expiresIn: ACCESS_TOKEN_TTL });

      const expiresAt = new Date(Date.now() + REFRESH_TOKEN_TTL_MS);
      const session = await prisma.session.create({
        data: { userId: user.id, token: app.jwt.sign({ sub: user.id, type: 'refresh' }, { expiresIn: '7d' }), expiresAt },
      });

      return reply.send({
        user: { id: user.id, email: user.email, name: user.name, createdAt: user.createdAt },
        accessToken,
        refreshToken: session.token,
      });
    }
  );

  // POST /auth/refresh
  app.post<{
    Body: { refreshToken: string };
  }>(
    '/auth/refresh',
    {
      schema: {
        body: {
          type: 'object',
          required: ['refreshToken'],
          properties: {
            refreshToken: { type: 'string' },
          },
        },
      },
    },
    async (request, reply) => {
      const { refreshToken } = request.body;

      let payload: { sub: string; type?: string };
      try {
        payload = app.jwt.verify<{ sub: string; type?: string }>(refreshToken);
      } catch {
        return reply.unauthorized('Invalid or expired refresh token');
      }

      if (payload.type !== 'refresh') {
        return reply.unauthorized('Invalid token type');
      }

      const session = await prisma.session.findUnique({ where: { token: refreshToken } });
      if (!session || session.expiresAt < new Date()) {
        return reply.unauthorized('Session expired or not found');
      }

      const accessToken = app.jwt.sign({ sub: session.userId }, { expiresIn: ACCESS_TOKEN_TTL });

      return reply.send({ accessToken });
    }
  );

  // POST /auth/logout
  app.post<{
    Body: { refreshToken: string };
  }>(
    '/auth/logout',
    {
      schema: {
        body: {
          type: 'object',
          required: ['refreshToken'],
          properties: {
            refreshToken: { type: 'string' },
          },
        },
      },
    },
    async (request, reply) => {
      const { refreshToken } = request.body;

      await prisma.session.deleteMany({ where: { token: refreshToken } });

      return reply.send({ success: true });
    }
  );

  // GET /auth/me — requires auth
  app.get(
    '/auth/me',
    { preHandler: [app.authenticate] },
    async (request, reply) => {
      const { sub } = request.user as { sub: string };
      const user = await prisma.user.findUnique({
        where: { id: sub },
        select: { id: true, email: true, name: true, createdAt: true },
      });
      if (!user) return reply.notFound('User not found');
      return reply.send({ user });
    }
  );
}
