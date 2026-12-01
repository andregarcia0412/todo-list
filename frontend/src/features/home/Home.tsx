import { Box } from "@mui/material";
import { TaskCard } from "./components/TaskCard";

export const Home = () => {
  return (
    <Box>
      <TaskCard
        title="Finalize pricing page copy"
        priority="LOW"
        description="Align the tiers with the new annual discount and update the FAQ"
        deadline={new Date("12-2-26")}
      />
    </Box>
  );
};
