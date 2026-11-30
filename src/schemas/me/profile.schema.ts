import { z } from "zod";
import { basePersonFields } from "../person/base.person.schema";

export const profileSchema = z
  .object(basePersonFields)
  .omit({ documentNumber: true });

export type ProfileSchema = z.infer<typeof profileSchema>;
