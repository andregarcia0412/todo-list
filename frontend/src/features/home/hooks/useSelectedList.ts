import { useQuery } from "@tanstack/react-query";
import { useParams } from "react-router-dom";
import { getErrorMessage } from "../../../core/api/getErrorMessage";
import { listApi } from "../api/listApi";
import { useLists } from "./useLists";

export const useSelectedList = () => {
  const { listId } = useParams();
  const { lists, isSuccess, errorMessage: listsError } = useLists();

  const selectedId = listId ? Number(listId) : lists[0]?.id;

  const query = useQuery({
    queryKey: ["lists", selectedId],
    queryFn: () => listApi.getListById(selectedId),
    enabled: selectedId !== undefined,
    placeholderData: lists.find((list) => list.id === selectedId),
  });

  const listError =
    query.error &&
    getErrorMessage(query.error, {
      400: "List not found. Try another one.",
      404: "List not found. Try another one.",
    });

  return {
    ...query,
    selectedId,
    isEmpty: selectedId === undefined && isSuccess,
    errorMessage: listError ?? (selectedId === undefined ? listsError : null),
  };
};
