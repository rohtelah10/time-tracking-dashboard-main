import styled, { type DefaultTheme } from "styled-components";

interface TextProps {
    children : React.ReactNode;
    color?: keyof DefaultTheme["colors"];
}

export const TextPreset1 = styled.p<TextProps>`
  font-family: "Rubik", sans-serif;
  font-size: 56px;
  font-weight: 300;
  line-height: 66px;
  letter-spacing: 0px;

  color : ${ ( { theme, color }) => color ? theme.colors[color] : theme.colors["black"]};
`;
export const TextPreset2 = styled.p<TextProps>`
  font-family: "Rubik", sans-serif;
  font-size: 40px;
  font-weight: 300;
  line-height: 47px;
  letter-spacing: 0px;

  color : ${ ( { theme, color }) => color ? theme.colors[color] : theme.colors["black"]};
`;
export const TextPreset3 = styled.p<TextProps>`
  font-family: "Rubik", sans-serif;
  font-size: 32px;
  font-weight: 300;
  line-height: 38px;
  letter-spacing: 0px;

  color : ${ ( { theme, color }) => color ? theme.colors[color] : theme.colors["black"]};
`;
export const TextPreset4 = styled.p<TextProps>`
  font-family: "Rubik", sans-serif;
  font-size: 24px;
  font-weight: 300;
  line-height: 28px;
  letter-spacing: 0px;

  color : ${ ( { theme, color }) => color ? theme.colors[color] : theme.colors["black"]};
`;
export const TextPreset5Medium = styled.p<TextProps>`
  font-family: "Rubik", sans-serif;
  font-size: 18px;
  font-weight: 500;
  line-height: 21px;
  letter-spacing: 0px;

  color : ${ ( { theme, color }) => color ? theme.colors[color] : theme.colors["black"]};
`;
export const TextPreset5Regular = styled.p<TextProps>`
  font-family: "Rubik", sans-serif;
  font-size: 18px;
  font-weight: 400;
  line-height: 21px;
  letter-spacing: 0px;

  color : ${ ( { theme, color }) => color ? theme.colors[color] : theme.colors["black"]};

`;
export const TextPreset6 = styled.p<TextProps>`
  font-family: "Rubik", sans-serif;
  font-size: 15px;
  font-weight: 300;
  line-height: 18px;
  letter-spacing: 0px;

  color : ${ ( { theme, color }) => color ? theme.colors[color] : theme.colors["black"]};
`;
