import { useInfiniteQuery } from "@tanstack/react-query";
import { listApi } from "../api/listApi";

export const useLists = () => {
  const query = useInfiniteQuery({
    queryKey: ["lists"],
    queryFn: ({ pageParam }) => listApi.getLists(pageParam),
    initialPageParam: 1,
    getNextPageParam: ({ meta }) =>
      meta.page < meta.totalPages ? meta.page + 1 : undefined,
  });

  return {
    ...query,
    lists: query.data?.pages.flatMap((page) => page.data) ?? [],
    errorMessage: query.error && "Could not get lists. Try again.",
  };
};
