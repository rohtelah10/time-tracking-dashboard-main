import Dashboard from "../pages/Dashboard";
import styled from "styled-components";

const Layout = () => {
 
  return (
    <LayoutStyle>
      <Dashboard />
    </LayoutStyle>
  );
};

export default Layout;

const LayoutStyle = styled.div`
  width: 100%;
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  /* border: 2px solid #f00; */
  
  @media (min-width: 740px) and (max-width: 1024px) {
    margin: 173px 0;
  }

  @media (max-width: 700px) {
    margin: 80px 0;
  }
`;
