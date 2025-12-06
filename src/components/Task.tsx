import {
  TextPreset1,
  TextPreset3,
  TextPreset5Medium,
  TextPreset6,
} from "./Typography/Typography";
import OptionsImage from "../assets/images/icon-ellipsis.svg";
import styled, { type DefaultTheme } from "styled-components";
import { useScreenSize } from "../ScreenContext";
import { useState } from "react";

interface TaskProps {
  title: string;
  time: string;
  yesterday: string;
  icon?: string;
  bgcolor: keyof DefaultTheme["colors"];
}

const Task: React.FC<TaskProps> = ({
  title,
  time,
  yesterday,
  icon,
  bgcolor,
}) => {
  const screenSize = useScreenSize();
  const [hover, setHover] = useState<boolean>(false);

  console.log('icon : ', icon);
  return (
    <TaskBox $bgcolor={bgcolor}>
      <TaskImg src={icon}></TaskImg>
      <TaskContent
        $hover={hover}
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
      >
        <Title>
          <TextPreset5Medium color="white">{title}</TextPreset5Medium>
          <OptionsImg src={OptionsImage} alt="" />
        </Title>
        <Duration>
          {screenSize == "mobile" ? (
            <TextPreset3 color="white">{time}</TextPreset3>
          ) : (
            <TextPreset1 color="white">{time}</TextPreset1>
          )}
          <TextPreset6 color="navy-200">Last Week - {yesterday}</TextPreset6>
        </Duration>
      </TaskContent>
    </TaskBox>
  );
};

export default Task;

const TaskBox = styled.div<{ $bgcolor: keyof DefaultTheme["colors"] }>`
  width: clamp(200px, 19vw + 5px, 255px);
  display: flex;
  align-items: flex-end;

  position: relative;

  overflow: hidden;
  border-radius: 15px;
  /* border-bottom-left-radius: 40px;
  border-bottom-right-radius: 40px; */
  background: ${({ theme, $bgcolor }) =>
    theme.colors[$bgcolor] || theme.colors["black"]};

  @media (min-width: 740px) and (max-width: 1024px) {
    height: 213px;
  }

  @media (max-width: 700px) {
    width: 100%;
    height: 160px;
  }
`;

// const TaskImg = styled.div<{$imageUrl: string | undefined}>`
//   position: absolute;
//   top: -10px;
//   right: 20px;
//   width: px;
//   height: 64px;
//   background-image: ${ ( { $imageUrl }) => `url("${$imageUrl}")`};
//    background-size: cover;
//   background-position: center;
//   background-repeat: no-repeat;
// `;

const TaskImg = styled.img`
  position: absolute;
  top: -2%;
  right: 10%;

`;

const TaskContent = styled.section<{ $hover: boolean }>`
  width: 100%;
  position: absolute;
  padding: clamp(24px, 2.35vw, 32px);
  display: flex;
  flex-direction: column;
  gap: 24px;
  border-radius: 15px;
  background-color: ${(props) =>
    props.$hover
      ? props.theme.colors["navy-800"]
      : props.theme.colors["navy-900"]};

  z-index: 1;

  @media (min-width: 740px) and (max-width: 1024px) {
    gap: 16px;
  }
  @media (max-width: 700px) {
    width: 100%;
    gap: 8px;
  }
`;

const Title = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const OptionsImg = styled.img`
  width: 21px;
`;

const Duration = styled.section`
  display: flex;
  flex-direction: column;

  @media (max-width: 700px) {
    width: 100%;
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
  }
`;
