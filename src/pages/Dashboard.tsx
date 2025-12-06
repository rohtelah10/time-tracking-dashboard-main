import Task from "../components/Task";
import Profile from "../components/Profile";
import { TimeTrackerData } from "../data/data";
import { styled, type DefaultTheme } from "styled-components";
import { useState } from "react";
import WorkImg from "../assets/images/icon-work.svg";
import PlayImg from "../assets/images/icon-play.svg";
import StudyImg from "../assets/images/icon-study.svg";
import ExerciseImg from "../assets/images/icon-exercise.svg";
import SocialImg from "../assets/images/icon-social.svg";
import SelfCareImg from "../assets/images/icon-self-care.svg";

const Dashboard = () => {
  const [time, setTime] = useState<"Daily" | "Weekly" | "Monthly">("Daily");
  const backColor = {
    "Work": "orange",
    "Play": "blue-300",
    "Study": "pink",
    "Exercise": "green-400",
    "Social": "purple-700",
    "Self Care": "yellow-300" 
  }
  const backImg = {
    "Work": WorkImg,
    "Play": PlayImg,
    "Study": StudyImg,
    "Exercise": ExerciseImg,
    "Social": SocialImg,
    "Self Care": SelfCareImg 
  }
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
              icon={backImg[elem.name as keyof typeof backImg]}
              bgcolor={backColor[elem.name as keyof typeof backColor] as keyof DefaultTheme["colors"]}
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
