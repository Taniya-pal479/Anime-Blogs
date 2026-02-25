import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const blogApi = createApi({
  reducerPath: "blogApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "https://localhost:7210/api",
    prepareHeaders: (headers, { getState }) => {
      // Redux state se token nikaalein
      const token = getState().auth.token;

      // Agar token hai, toh Authorization header add karein
      if (token) {
        headers.set("authorization", `Bearer ${token}`);
      }
      return headers;
    },
  }),
  endpoints: (builder) => ({
    getRecentPosts: builder.query({
      query: () => "/blog/getposts",
      providesTags: ["Post"],
    }),
    getSinglePost: builder.query({
      query: (id) => `/public/single/${id}`,
      providesTags: (result, error, id) => [{ type: "Post", id }],
    }),
    loginUser: builder.mutation({
      query: (credentials) => ({
        url: "/Auth/Login",
        method: "POST",
        body: credentials,
      }),
    }),
    registerUser: builder.mutation({
      query: (userData) => ({
        url: "/Auth/Register",
        method: "POST",
        body: userData,
      }),
    }),
  }),
});

export const { useLoginUserMutation, useRegisterUserMutation ,useGetRecentPostsQuery} = blogApi;
