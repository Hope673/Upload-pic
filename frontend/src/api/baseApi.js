import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const api = createApi({
  reducerPath: "api",
  baseUrl: import.meta.env.VITE_API_URL || "/",
  tagTypes: ["Products"],
  endpoints: (builder) => ({}),
});
