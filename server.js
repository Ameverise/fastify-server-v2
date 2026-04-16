const fastify = require('fastify')({ logger: true });
const path = require('node:path');

fastify.register(require('@fastify/formbody'));

fastify.register(require('@fastify/view'), {
  engine: {
    pug: require('pug')
  },
  root: path.join(__dirname, 'views'),
  viewExt: 'pug',
  includeViewExtension: true
});

fastify.register(require('@fastify/static'), {
  root: path.join(__dirname, 'public'),
  prefix: '/public/',
  decorateReply: false
});

let users = [
  { id: 1, name: 'Johnny Silverhand', email: 'johnny@cyberhand.com' },
  { id: 2, name: 'Jesse Pinkman', email: 'pinkmanjessee@pikmin.xyz' }
];

fastify.get('/users', async (request, reply) => {
  const success = request.query.success === 'true';
  
  return reply.view('users', { 
    title: 'Список пользователей',
    users,
    success
  });
});

fastify.get('/users/create', async (request, reply) => {
  return reply.view('create', { 
    title: 'Создать пользователя' 
  });
});

fastify.post('/users', async (request, reply) => {
  const { name, email } = request.body;

  if (!name || !email) {
    return reply.code(400).view('create', {
      title: 'Создать пользователя',
      error: 'Имя и email обязательны'
    });
  }

  const newUser = {
    id: users.length + 1,
    name: name.trim(),
    email: email.trim()
  };

  users.push(newUser);

  return reply.redirect('/users?success=true');
});

fastify.get('/', async (request, reply) => {
  return reply.view('layout', { title: 'Fastify + Pug Demo' });
});

const start = async () => {
  try {
    await fastify.listen({ port: 3000, host: '0.0.0.0' });
    console.log('Сервер запущен: http://localhost:3000/users');
  } catch (err) {
    fastify.log.error(err);
    process.exit(1);
  }
};

start();