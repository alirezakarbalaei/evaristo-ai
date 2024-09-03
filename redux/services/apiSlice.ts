import { fetchBaseQuery } from "@reduxjs/toolkit/query";
import { getSession } from "next-auth/react";
import { BaseQueryFn } from "@/types/redux/services/ApiSliceTypes";
import { createApi } from "@reduxjs/toolkit/query/react";

const baseQuery = fetchBaseQuery({
    baseUrl: process.env.NEXT_PUBLIC_API_URL,
    prepareHeaders: async (headers, {getState}) => {
        const session = await getSession();

        if(session) {
            // @ts-ignore
            headers.set("authorization", `Bearer ${session.token} `)
            headers.set("Accept-language", "fa")
            headers.set("Accept", "application/json")
        }else {
            headers.set("authorization", `unauthorized`)
        }
    }
}) as BaseQueryFn

export const apiSlice = createApi({
    baseQuery,
    refetchOnReconnect: true,
    tagTypes:['Users'],
    endpoints: (builder) => ({})
})