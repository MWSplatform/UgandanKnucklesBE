import { FastifyReply } from "fastify";
import HttpStatus from "http-status";
import { RequestWithUser } from "../interfaces/request";
import { CountryService } from "../services";

export async function getLeaderboard(
  request: RequestWithUser,
  reply: FastifyReply
): Promise<void> {
  reply.code(HttpStatus.OK).send(await CountryService.getLeaderboard());
}

export async function createCountries(
  request: RequestWithUser,
  reply: FastifyReply
): Promise<void> {
  reply.code(HttpStatus.OK).send(await CountryService.createCountries());
}

export async function getCountryCps(
  request: RequestWithUser,
  reply: FastifyReply
): Promise<void> {
  const { country_code } = request.query;
  reply.code(HttpStatus.OK).send(await CountryService.getCountryCps(country_code));
}

