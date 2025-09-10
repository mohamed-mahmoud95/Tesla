import styled from "styled-components";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import { Close } from "@mui/icons-material";
import { useState } from "react";
const Header = () => {
  const [BurgerState, SetBurgerState] = useState(false);
  return (
    <Container>
      <a>
        <img src="/logo.svg" alt="" />
      </a>
      <Menu>
        <a href="#">Model S</a>
        <a href="#">Model Y</a>
        <a href="#">Model 3</a>
        <a href="#">Model X</a>
      </Menu>

      <RightMenu>
        <a href="#"> Shop</a>
        <a href="#">Tesla Account</a>
        <CustomMenu onClick={() => SetBurgerState(true)} />
      </RightMenu>

      <BurgerNav show={BurgerState}>
        <CloseWaber>
          <CustoClose onClick={() => SetBurgerState(false)} />
        </CloseWaber>
        <li>
          <a href="#">Model</a>
        </li>
        <li>
          <a href="#">Model</a>
        </li>
        <li>
          <a href="#">Model</a>
        </li>
        <li>
          <a href="#">Model</a>
        </li>
        <li>
          <a href="#">Model</a>
        </li>
        <li>
          <a href="#">Model</a>
        </li>
        <li>
          <a href="#">Model</a>
        </li>
      </BurgerNav>
    </Container>
  );
};

export default Header;

const Container = styled.div`
  min-height: 60px;
  position: fixed;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 20px;
  right: 0;
  left: 0;
  top: 0;
  z-index: 1;
`;
const Menu = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  flex: 1;
  a {
    font-weigt: 600;
    text-transform: uppercase;
    margin-right: 10px;
    @media (max-width: 768px) {
      display: none;
    }
  }
`;
const RightMenu = styled.div`
  display: flex;
  align-items: center;
  a {
    font-weigt: 600;
    padding: 0 10px;
    flex-wrap: nowrap;
  }
`;

const CustomMenu = styled(MenuIcon)`
  cursor: pointer;
`;

const BurgerNav = styled.div`
  position: fixed;
  top: 0;
  bottom: 0;
  right: 0;
  width: 300px;
  background: white;
  z-index: 16;
  list-style: none;
  padding: 20px;
  display: flex;
  flex-direction: column;
  text-align: start;
  transform: ${(props) => (props.show ? "translateX(0)" : " translateX(100%)")};
  transition: transform 0.5s ease-in-out;
  li {
    padding: 15px 0;
    border-bottom: 1px solid rgba(0, 0, 0, 0.2);
    a {
      font-weight: 600;
    }
  }
`;

const CustoClose = styled(CloseIcon)`
  cursor: pointer;
`;

const CloseWaber = styled.div`
  display: flex;
  justify-content: flex-end;
`;
