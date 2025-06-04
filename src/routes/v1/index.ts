import { FastifyInstance, FastifyPluginOptions } from 'fastify';
import UsersRoutes from './user-routes';
import CountryRoutes from './country-routes';
import AuthenticationRoutes from './authentication-routes';

export default function routes(fastify: FastifyInstance, opts: FastifyPluginOptions, done: (err?: Error) => void): void {
    fastify.get('/health-check', opts, async (request, reply): Promise<any> => {
        reply.send({ ok: true });
    });

    fastify.register(UsersRoutes);
    fastify.register(CountryRoutes);
    fastify.register(AuthenticationRoutes);
    done();
}