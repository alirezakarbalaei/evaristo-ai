import { apiSlice } from "../apiSlice";
import { BaseQueryFn } from "@/types/redux/services/ApiSliceTypes";


// types.ts
export interface User {
    id: string;
    name: string;
    email: string;
    // Add other user properties here
  }
  
  export interface UpdateUserRequest {
    id: string;
    body: Partial<User>; // Assuming you are sending only the fields to update
  }
  
  export interface CreateUserRequest {
    body: User; // Assuming the body includes all user fields to create a new user
  }

const apiWithTag = apiSlice.enhanceEndpoints({ addTagTypes: ["Users"] });


export const usersApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getUser: builder.query<User, string>({
      query: (id) => ({
        method: "GET",
        url: `/admin/users/${id}`,
      }),
      providesTags: ["Users"],
    }),

    addUser: builder.mutation<User, CreateUserRequest>({
      query: (body) => ({
        method: "POST",
        url: "/admin/users",
        body,
      }),
      invalidatesTags: ["Users"],
    }),

    updateUser: builder.mutation<User, UpdateUserRequest>({
      query: ({ id, body }) => ({
        method: "PUT",
        url: `/admin/users/${id}`,
        body,
      }),
      invalidatesTags: ["Users"],
    }),
  }),
  overrideExisting: false,
});

export const {
  useGetUserQuery,
  useAddUserMutation,
  useUpdateUserMutation,
} = usersApi;