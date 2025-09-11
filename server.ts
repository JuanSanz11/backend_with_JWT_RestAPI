import fastify from 'fastify';
import fastifySwagger from '@fastify/swagger';
import fastifySwaggerUi from '@fastify/swagger-ui';
import { ZodTypeProvider, serializerCompiler, validatorCompiler } from 'fastify-type-provider-zod';

import { getCoursesRoute } from './routes/get-courses.ts';
import { getCourseByIdRoute } from './routes/get-course-by-id.ts';
import { createCourseRoute } from './routes/create-course.ts';

const server = fastify().withTypeProvider<ZodTypeProvider>();

// 🧪 Swagger setup
await server.register(fastifySwagger, {
  openapi: {
    info: {
      title: 'Cursos API',
      description: 'Documentación de la API de cursos',
      version: '1.0.0',
    },
  },
});

await server.register(fastifySwaggerUi, {
  routePrefix: '/docs',
  uiConfig: {
    docExpansion: 'list',
    deepLinking: false,
  },
});

// 🛠️ Zod compilers
server.setValidatorCompiler(validatorCompiler);
server.setSerializerCompiler(serializerCompiler);

// 📦 Rutas
await getCoursesRoute(server);
await getCourseByIdRoute(server);
await createCourseRoute(server);

// 🚀 ON Server
server.listen({ port: 3000, host: '0.0.0.0' }).then(() => {
  console.log('Http ON: http://localhost:3000');
  console.log('Swagger UI: http://localhost:3000/docs');
});
