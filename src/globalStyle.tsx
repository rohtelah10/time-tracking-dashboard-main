import { createGlobalStyle } from "styled-components";

const GlobalStyle = createGlobalStyle`

    * {
        padding: 0;
        margin: 0;
        box-sizing: border-box;
    }

    body {
        background-color: ${(props) => props.theme.colors["navy-950"]};
    }

`;

export default GlobalStyle;
