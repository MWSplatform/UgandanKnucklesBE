import { FastifyReply } from "fastify";
import HttpStatus from "http-status";
import { RequestWithUser } from "../interfaces/request";
import { UserService } from "../services";
import * as JWT from "../utils/jwt";

export async function testCloudflare(
  request: RequestWithUser,
  reply: FastifyReply
): Promise<void> {
  console.log(request);
  
  const { ip, country_code } = request.body;
  console.log(ip, country_code);
  const country_code_header = request.headers['cf-ipcountry'];
  console.log(country_code_header, 'country_code_header');  

  reply.code(HttpStatus.OK).send(country_code_header);
}

export async function clickUser(
  request: RequestWithUser,
  reply: FastifyReply
): Promise<void> {
  const country_code_header = request.headers['cf-ipcountry'];
  const userIp = request.headers['cf-connecting-ip'];

  console.log(country_code_header, 'country_code_header');  
  console.log(userIp, 'userIp');  
  
  // const token = await JWT.getToken(request);
  // const user = await JWT.verifyAccessToken(token);

  // const { click_count, country_code } = request.body;
  // reply.code(HttpStatus.OK).send(await UserService.clickUser(user.id, click_count, country_code));

  // const token = await JWT.getToken(request);
  // const user = await JWT.verifyAccessToken(token);

  console.log("request.body---------------->", request.body);
  console.log(request.headers['user-agent'], 'request.body');
  
  let user;
  const token = await JWT.getToken(request);
  console.log("token---------------->", token);
  
  if (token) {
    user = await JWT.verifyAccessToken(token);
  }

  console.log("user---------------->", user);
  
  const { click_count, country_code } = request.body;
  reply.code(HttpStatus.OK).send(await UserService.clickUser(user?.id, click_count, country_code));
}

export async function getUsers(
  request: RequestWithUser,
  reply: FastifyReply
): Promise<void> {
  reply.code(HttpStatus.OK).send(await UserService.getUsers());
}

export async function getCDNCGI(
  request: RequestWithUser,
  reply: FastifyReply
): Promise<void> {
  reply.code(HttpStatus.OK).send({
    ip: request.headers['cf-connecting-ip'],
    country_code: request.headers['cf-ipcountry'],
    user_agent: request.headers['user-agent'],
    referer: request.headers['referer'],
    host: request.headers['host'],
    accept: request.headers['accept'],
    accept_encoding: request.headers['accept-encoding'],
    accept_language: request.headers['accept-language'],
  });
}