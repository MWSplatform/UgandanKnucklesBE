import { FastifyReply } from "fastify";
import HttpStatus from "http-status";
import { RequestWithUser } from "../interfaces/request";
import { UserService } from "../services";

export async function clickUser(
  request: RequestWithUser,
  reply: FastifyReply
): Promise<void> {
  const { user_id } = request.body;
  const { click_count, country_code } = request.body;
  reply.code(HttpStatus.OK).send(await UserService.clickUser(user_id, click_count, country_code));
}

export async function getUsers(
  request: RequestWithUser,
  reply: FastifyReply
): Promise<void> {
  reply.code(HttpStatus.OK).send(await UserService.getUsers());
}
