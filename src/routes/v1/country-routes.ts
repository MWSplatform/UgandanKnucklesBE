import { FastifyInstance, FastifyPluginOptions } from "fastify";
import Joi from "joi";
import { CountryController, UserController } from "../../controllers";
import { getBasedSchema } from "./schema";

export default function routes(
  fastify: FastifyInstance,
  opts: FastifyPluginOptions,
  done: (err?: Error) => void
): void {
  const basedSchema = (includeSecurity = true) =>
    getBasedSchema("users-router", includeSecurity);

  fastify.get(
    '/leaderboard',
    {
        schema: {
            ...basedSchema(true),
            summary: 'Get leaderboard router',
        },
    },
    CountryController.getLeaderboard
);

  fastify.post(
      '/countries',
      {
          schema: {
              ...basedSchema(true),
              summary: 'Create countries router',
          },
      },
      CountryController.createCountries
  );

  fastify.get(
    '/get-cps',
    {
        schema: {
            ...basedSchema(true),
            querystring: Joi.object({
                country_code: Joi.string().required(),
            }).required(),
            summary: 'Get cps router',
        },
    },
    CountryController.getCountryCps
);

  done();
}
