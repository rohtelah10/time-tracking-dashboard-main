import Task from "../components/Task";
import Profile from "../components/Profile";
import { TimeTrackerData } from "../data/data";
import { styled, type DefaultTheme } from "styled-components";
import { useState } from "react";

const Dashboard = () => {
  const [time, setTime] = useState<"Daily" | "Weekly" | "Monthly">("Daily");
  console.log("TimeTrackerData : ", TimeTrackerData);
  return (
    <DashboardContainer>
      <Profile setTime={setTime} time={time}></Profile>
      <Tasks>
        {TimeTrackerData[time].map((elem) => {
          return (
            <Task
              key={elem.name}
              title={elem.name}
              time={elem.time}
              yesterday={elem.yesterday}
              icon={elem.icon}
              bgcolor={elem.bgcolor as keyof DefaultTheme["colors"]}
            />
          );
        })}
      </Tasks>
    </DashboardContainer>
  );
};

export default Dashboard;

const DashboardContainer = styled.main`
  display: flex;
  gap: clamp(24px, 2.35vw, 32px);

  @media (min-width: 740px) and (max-width: 1024px) {
    flex-direction: column;
  }

  @media (max-width: 700px) {
    flex-direction: column;
  }
`;

const Tasks = styled.section`
  display: grid;
  grid-template-rows: repeat(2, 1fr);
  grid-template-columns: repeat(3, 1fr);
  gap: clamp(24px, 2.35vw, 32px);

  @media (max-width: 700px) {
    width: 100%;
    grid-template-columns: repeat(1, 1fr);
  }
`;
