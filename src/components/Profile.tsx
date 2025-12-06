import styled from "styled-components";
import {
  TextPreset2,
  TextPreset4,
  TextPreset5Regular,
  TextPreset6,
} from "./Typography/Typography";
import ProfileImage from "../assets/images/image-jeremy.png";
import { useScreenSize } from "../ScreenContext";

interface ProfileProps {
  time: "Daily" | "Weekly" | "Monthly";
  setTime: React.Dispatch<React.SetStateAction<"Daily" | "Weekly" | "Monthly">>;
}

const Profile: React.FC<ProfileProps> = ({ time, setTime }) => {
  const screenSize = useScreenSize();
  
  return (
    <ProfileContainer>
      <ProfileCard>
        <ProfileImg src={ProfileImage} alt="" />    
        <Report>
          <TextPreset6 color="navy-200">Report for</TextPreset6>

          {screenSize == "desktop" ? (
            <TextPreset2 color="white">Jeremy Robson</TextPreset2>
          ) : (
            <TextPreset4 color="white">Jeremy Robson</TextPreset4>
          )}
        </Report>
      </ProfileCard>
      <Duration>
        <DurationButton onClick={() => setTime("Daily")}>
          <TextPreset5Regular color={time == "Daily" ? "white" : "purple-500"}>
            Daily
          </TextPreset5Regular>
        </DurationButton>
        <DurationButton onClick={() => setTime("Weekly")}>
          <TextPreset5Regular color={time == "Weekly" ? "white" : "purple-500"}>
            Weekly
          </TextPreset5Regular>
        </DurationButton>
        <DurationButton onClick={() => setTime("Monthly")}>
          <TextPreset5Regular
            color={time == "Monthly" ? "white" : "purple-500"}
          >
            Monthly
          </TextPreset5Regular>
        </DurationButton>
      </Duration>
    </ProfileContainer>
  );
};

export default Profile;

const ProfileContainer = styled.aside`
  display: flex;
  flex-direction: column;
  width: 255px;
  height: clamp(470px, 46vw, 520px);
  border-radius: 15px;
  background-color: ${(props) => props.theme.colors["navy-900"]};

  @media (min-width: 740px) and (max-width: 1024px) {
    flex-direction: column;
    width: 100%;
    height: auto;
  }

  @media (max-width: 700px) {
    width: 100%;
    height: auto;
  }
`;

const ProfileCard = styled.figure`
  padding: clamp(24px, 2.35vw, 32px);
  height: clamp(320px, 31.5vw, 354px);
  display: flex;
  flex-direction: column;
  border-radius: 15px;
  gap: 40px;
  background-color: ${(props) => props.theme.colors["purple-600"]};

  @media (min-width: 740px) and (max-width: 1024px) {
    flex-direction: row;
    align-items: center;
    height: auto;
    width: 100%;
    height: auto;
    padding: 24px;
  }

  @media (max-width: 700px) {
    width: 100%;
    height: auto;
    flex-direction: row;
    align-items: center;
  }
`;

const ProfileImg = styled.img`
  width: 78px;
  height: 78px;
  box-shadow: 0 4px 4px rgba(0, 0, 0, 0.25);
  border-radius: 50%;
  border: 2px solid #fff;

  @media (max-width: 1024px) {
    width: 64px;
    height: 64px;
  }
`;

const Report = styled.section`
  display: flex;
  flex-direction: column;

  @media (min-width: 740px) and (max-width: 1024px) {
    width: 100%;
    gap: 8px;
  }
`;

const Duration = styled.nav`
  padding: clamp(24px, 2.35vw, 32px);
  display: flex;
  flex-direction: column;
  flex-grow: 1;
  justify-content: space-between;

  @media (min-width: 740px) and (max-width: 1024px) {
    flex-direction: row;
    width: 100%;
    justify-content: center;
    gap: 8px;
  }

  @media (max-width: 700px) {
    flex-direction: row;
  }
`;

const DurationButton = styled.button`
  background-color: transparent;
  border: none;
  display: flex;
  cursor: pointer;

  @media (min-width: 740px) and (max-width: 1024px) {
    min-width: 109px;
    justify-content: center;
  }
`;
