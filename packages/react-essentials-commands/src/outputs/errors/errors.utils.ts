import { properties } from "#src/outputs/properties";
import { type AsyncFunc, type Func } from "#src/types";

/**
 * Throws an error and terminates the execution of the current function.
 *
 * @param error - The error object to be thrown.
 * @throws The provided error object.
 * @returns This function never returns as it always throws an error.
 */
export function emit(error: Error): never;

/**
 * Throws an error with the provided message and options.
 *
 * @param message - The error message to be thrown.
 * @param options - Optional error options.
 * @throws An Error object with the provided message and options.
 * @returns This function never returns as it always throws an error.
 */
export function emit(message: string, options?: ErrorOptions): never;

export function emit(
  errorOrMessage: Error | string,
  options?: ErrorOptions,
): never {
  if (typeof errorOrMessage === "string")
    throw new Error(errorOrMessage, options);

  throw errorOrMessage;
}

function getPropertyHelper(
  error: unknown,
  propertyName: string,
  notFound: string,
): string | undefined {
  if (typeof error === "undefined") return undefined;
  if (typeof error === "string") return error;
  if (properties.has(error, propertyName, "string")) return error[propertyName];
  if (properties.has(error, propertyName, "number"))
    return error[propertyName].toString();
  if (properties.has(error, propertyName, "boolean"))
    return error[propertyName].toString();
  return notFound;
}

/**
 * Extracts the message from an error object.
 *
 * @param error - The error object to extract the message from.
 * @param notFound - Optional string to return if the error does not have a message.
 *
 *  @returns The message from the error object, or the `notFound` string if provided, or a default message if no message is found.
 */
export function getMessage(
  error: unknown,
  notFound?: string,
): string | undefined {
  return getPropertyHelper(
    error,
    "message",
    notFound || "An unexpected error occurred",
  );
}

/**
 * Extracts the name from an error object.
 *
 * @param error - The error object to extract the name from.
 * @param notFound - Optional string to return if the error does not have a name.
 *
 *  @returns The name from the error object, or the `notFound` string if provided, or a default name if no name is found.
 */
export function getName(error: unknown, notFound?: string): string | undefined {
  return getPropertyHelper(error, "name", notFound || "Error");
}

/**
 * Extracts the stack from an error object.
 *
 * @param error - The error object to extract the stack from.
 * @param notFound - Optional string to return if the error does not have a stack.
 *
 *  @returns The stack from the error object, or the `notFound` string if provided, or a default stack if no stack is found.
 */
export function getStack(
  error: unknown,
  notFound?: string,
): string | undefined {
  return getPropertyHelper(error, "stack", notFound || "");
}

/**
 * Executes a synchronous function and catches any errors that occur.
 *
 * If the `callback` function throws an error the `catchCallback` function is called with the error.
 *
 * @param callback - The function to execute.
 * @param catchCallback - The function to execute if an error is thrown. Receives the error as its argument.
 *
 * @returns The result of `callback`, or the result of `catchCallback` if an error occurs.
 */
export function handle<TResult, TResultCatch>(
  callback: Func<TResult>,
  catchCallback: Func<TResultCatch, [error: unknown]>,
): TResult | TResultCatch;

/**
 * Executes an asynchronous function and catches any errors that occur.
 *
 * If the `callback` function returns a rejected promise the `catchCallback` function is called with the error.
 *
 * @param callback - The function to execute.
 * @param catchCallback - The function to execute if a promise is rejected. Receives the error as its argument.
 *
 * @returns The result of `callback`, or the result of `catchCallback` if an error occurs.
 */
export function handle<TResult, TResultCatch>(
  callback: AsyncFunc<TResult>,
  catchCallback: Func<TResultCatch, [error: unknown]>,
): Promise<TResult | TResultCatch>;

export function handle<TResult, TResultCatch>(
  callback: Func<TResult> | AsyncFunc<TResult>,
  catchCallback: Func<TResultCatch, [error: unknown]>,
): TResult | TResultCatch | Promise<TResult | TResultCatch> {
  try {
    const result = callback();
    if (!(result instanceof Promise)) return result;
    return result.catch(catchCallback);
  } catch (error) {
    return catchCallback(error);
  }
}
