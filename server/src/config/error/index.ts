const errorStatusCodes = {
  Internal_Error: 500,
  Bad_Request: 400,
  Unauthorized: 401,
  Forbidden: 403,
  Not_Found: 404,
  Conflict: 409,
  Validation_Error: 422,
} as const;

class CustomError extends Error {
  status: string;
  statusCode: number;
  message: string;

  constructor(errorStatus: {
    status: keyof typeof errorStatusCodes;
    message: string;
  }) {
    const statusCode = errorStatusCodes[errorStatus.status];
    super(errorStatus.message);

    this.status = errorStatus.status;
    this.statusCode = statusCode;
    this.message = errorStatus.message;
  }
}

export default CustomError;
