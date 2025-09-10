import { Fade, Flip, Zoom } from "react-reveal";
import styled from "styled-components";

const Section = ({
  title,
  description,
  backgroundImg,
  leftButtomText,
  rightButtomText,
}) => {
  return (
    <Wrap bgImage={backgroundImg}>
      <Flip bottom>
        <ItemText>
          <h1>{title}</h1>
          <p>{description}</p>
        </ItemText>
      </Flip>

      <Buttons>
        <Zoom bottom>
          <ButtonGroup>
            <LeftButton>{leftButtomText}</LeftButton>
            {rightButtomText && <RightButton>{rightButtomText}</RightButton>}
          </ButtonGroup>
          <DownArrow src="/down-arrow.svg" />
        </Zoom>
      </Buttons>
    </Wrap>
  );
};

export default Section;

const Wrap = styled.div`
  width: 100vw;
  height: 100vh;
  background-image: url("/model-s.jpg");
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-direction: column;
  background-image: ${(props) => `url("/${props.bgImage}")`};
`;

const ItemText = styled.div`
  text-align: center;
  padding-top: 15vh;
`;
const ButtonGroup = styled.div`
  display: flex;
  margin-bottom: 30px;
  @media (max-width: 768px) {
    flex-direction: column;
  }
`;
const LeftButton = styled.div`
  background-color: rgba(23, 26, 32, 0.8);
  height: 40px;
  color: white;
  width: 256px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 100px;
  opacity: 0.85;
  font-size: 12px;
  text-transform: uppercase;
  cursor: pointer;
  margin: 8px;
`;
const RightButton = styled(LeftButton)`
  background-color: white;
  color: black;
  opacity: 0.65;
`;
const DownArrow = styled.img`
  height: 40px;
  overflow-x: hidden;
  animation: animateDown 1.5s infinite;
  text-align: center;
`;

const Buttons = styled.div``;
