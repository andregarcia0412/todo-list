import { useParams } from "react-router-dom";
import { useLists } from "./useLists";

export const useSelectedList = () => {
  const { listId } = useParams();
  const { lists } = useLists();

  const selectedId = listId ? Number(listId) : lists[0]?.id;

  return {
    selectedId,
    selectedList: lists.find((list) => list.id === selectedId),
  };
};
