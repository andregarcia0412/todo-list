import { BadRequestError } from "../error/bad-request.error";

const MAX_INT = 2_147_483_647;

export const parseId = (raw: string) => {
  if (!/^\d+$/.test(raw)) throw new BadRequestError("Invalid id");

  const id = Number(raw);

  if (id <= 0 || id > MAX_INT) throw new BadRequestError("Invalid id");
  return id;
};
