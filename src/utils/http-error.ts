// An Error that carries an HTTP status code.
// Throw it from a service or a controller:
//     throw new HttpError(401, "Invalid email or password.");
// and the errorHandler (middlewares/errors.middleware.ts) turns it into:
//     res.status(401).json({ message: "Invalid email or password." })
export class HttpError extends Error {
  status: number;

  constructor(status: number, message: string) {
    super(message);
    this.name = "HttpError";
    this.status = status;
  }
}

// Used by the Task 6 templates: an endpoint that is not written yet answers 501.
export function notImplemented(what: string): HttpError {
  return new HttpError(501, `Not implemented yet: ${what} (Task 6).`);
}
