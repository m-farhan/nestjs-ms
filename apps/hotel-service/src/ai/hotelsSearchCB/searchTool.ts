// lib/tools/hotelTool.ts
import { tool } from "@langchain/core/tools";
import { z } from "zod";
import hotels from "../../util/x";

export const searchHotels = tool(
  ({
    city,
    maxPrice,
    minRating,
  }: {
    city?: string;
    maxPrice?: number;
    minRating?: number;
  }): string => {
    const h = hotels.filter((hotel) => {
      return (
        (hotel.city.toLowerCase() === city?.toLowerCase() || !city) &&
        hotel.price <= (maxPrice || Infinity) &&
        hotel.rating >= (minRating || 0)
      );
    });

    return JSON.stringify(h);
  },
  {
    name: "search_hotels",
    description: "Search hotels by city, max price, and minimum rating",
    schema: z.object({
      city: z.string().optional(),
      maxPrice: z.number().optional(),
      minRating: z.number().optional(),
    }),
  },
);
