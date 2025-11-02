import HttpError from "./HttpError.js";

const validateBody = (schema, body) => {
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    const first = parsed.error.issues?.[0];
    throw new HttpError(400, first?.message || "Validation error");
  }
  
  return parsed.data;
};

export default validateBody;