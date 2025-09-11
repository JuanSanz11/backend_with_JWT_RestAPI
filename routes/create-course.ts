import { FastifyInstance } from 'fastify';
import crypto from 'node:crypto';
import { db } from '../src/db/client.ts';
import { courses } from '../src/db/schema.ts';

export async function createCourseRoute(server: FastifyInstance) {
  server.post('/courses', {
    schema: {
      tags: ['Crear'],
      body: {
        type: 'object',
        required: ['title'],
        properties: {
          title: {
            type: 'string',
            description: 'Título del nuevo curso',
          },
        },
      },
      response: {
        201: {
          description: 'Curso creado exitosamente',
          type: 'object',
          properties: {
            id: { type: 'string', example: 'uuid-generado' },
            title: { type: 'string', example: 'Curso de JavaScript moderno' },
          },
        },
        400: {
          description: 'Error de validación',
          type: 'object',
          properties: {
            message: { type: 'string', example: 'Título inválido' },
          },
        },
      },
    },
  }, async (request, reply) => {
    const { title } = request.body as { title?: string };

    if (!title || title.trim() === '') {
      return reply.code(400).send({ message: 'Título inválido' });
    }

    const newCourse = {
      id: crypto.randomUUID(),
      title,
    };

    await db.insert(courses).values(newCourse);
    return reply.code(201).send(newCourse);
  });
}
