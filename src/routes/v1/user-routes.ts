import { FastifyInstance, FastifyPluginOptions } from "fastify";
import Joi from "joi";
import { UserController } from "../../controllers";
import { getBasedSchema } from "./schema";

export default function routes(
  fastify: FastifyInstance,
  opts: FastifyPluginOptions,
  done: (err?: Error) => void
): void {
  const basedSchema = (includeSecurity = true) =>
    getBasedSchema("users-router", includeSecurity);

  fastify.post(
      '/test-cloudflare',
      {
          schema: {
              ...basedSchema(true),
              summary: 'Test cloudflare router',
          },
      },
      UserController.testCloudflare
  );

  fastify.post(
      '/click',
      {
          schema: {
              ...basedSchema(true),
              body: Joi.object({
                click_count: Joi.number().required(),
                country_code: Joi.string().required(),
              }),
              summary: 'Click user router',
          },
      },
      UserController.clickUser
  );

  fastify.get(
      '/users/leaderboard',
      {
          schema: {
              ...basedSchema(true),
              summary: 'Get users router',
          },
      },
      UserController.getUsers
  );

  fastify.get(
    '/cdn-cgi/trace',
        {
            schema: {
                ...basedSchema(true),
                summary: 'Get cdn-cgi/trace router',
            },
        },
        UserController.getCDNCGI
    );

  done();
}
