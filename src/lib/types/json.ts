/** JSON-serializable value shapes for components that render arbitrary JSON. */
export type JsonPrimitive = string | number | boolean | null | undefined;
export type JsonObject = { [key: string]: JsonValue };
export type JsonValue = JsonPrimitive | JsonValue[] | JsonObject;
