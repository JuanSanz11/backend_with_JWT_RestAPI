import fastify from 'fastify'
import crypto from 'node:crypto'

const server = fastify()

const courses = [
  {id: crypto.randomUUID(), title: 'ECO01'},
  {id: crypto.randomUUID(), title: 'ECO02'},
  {id: crypto.randomUUID(), title: 'ECO03'},
]

type Params = {
  id: string
}

type Body = {
  title: string
}

//GET Lista de charlas

server.get('/courses', (request, reply)=>{
  reply.send(courses)
})

//GET Busca de charla por ID

server.get('/courses/:id', (request,reply)=>{
  const { id } = request.params as Params
  const course = courses.find(c => c.id === id)

  if(!courses) {
    reply.code(400).send ({message: 'Curso no encontrado'})
  } else {
    reply.send(course)
  }
})

//POST Crear un nuevo recurso

server.post('/courses', async (request, reply)=>{
  const {title} = request.body as Body

  if(!title){
    reply.code(400).send({message: 'Titulo obligatorio'})
    return
  }

  const newCourse = {
    id: crypto.randomUUID(),
    title
  }
  courses.push(newCourse)
  reply.code(201).send(newCourse)
})

//ON Server

server.listen({port: 3000,
  host:'0.0.0.0'
}).then(()=>{
  console.log('Http ON')
})

