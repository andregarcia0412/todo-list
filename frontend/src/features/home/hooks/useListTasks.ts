import { useInfiniteQuery } from "@tanstack/react-query";
import { taskApi } from "../api/taskApi";

export const useListTasks = (listId: number) => {
  const query = useInfiniteQuery({
    queryKey: ["tasks", listId],
    queryFn: ({ pageParam }) => taskApi.findListTasks(pageParam, 20, listId),
    initialPageParam: 1,
    getNextPageParam: ({ meta }) =>
      meta.page < meta.totalPages ? meta.page + 1 : undefined,
  });

  return {
    ...query,
    tasks: query.data?.pages.flatMap((page) => page.data) ?? [],
    errorMessage: query.error && "Could not find tasks. Try again.",
  };
};
