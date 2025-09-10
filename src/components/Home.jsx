import React from "react";
import styled from "styled-components";
import Section from "./Section";
const Home = () => {
  return (
    <Container>
      <Section
        title="Model S"
        description="Order now and secure your place in line."
        backgroundImg="model-s.jpg"
        leftButtomText="Custom Order"
        rightButtomText="Existing Inventory"
      />
      <Section
        title="Model y"
        description="Order now and secure your place in line."
        backgroundImg="model-y.jpg"
        leftButtomText="Custom Order"
        rightButtomText="Existing Inventory"
      />
      <Section
        title="Model 3"
        description="Order now and secure your place in line."
        backgroundImg="model-3.jpg"
        leftButtomText="Custom Order"
        rightButtomText="Existing Inventory"
      />
      <Section
        title="Model X"
        description="Order now and secure your place in line."
        backgroundImg="model-x.jpg"
        leftButtomText="Custom Order"
        rightButtomText="Existing Inventory"
      />

      <Section
        title="Lowest Cost Solar Panels in America"
        description="Money-back guarantee"
        backgroundImg="solar-panel.jpg"
        leftButtomText="Order Now"
        rightButtomText="Learn More"
      />
      <Section
        title="Solar for your home"
        description="Solar for new and existing homes"
        backgroundImg="solar-roof.jpg"
        leftButtomText="Order Now"
        rightButtomText="Learn More"
      />

      <Section
        title="Accessories "
        description=""
        backgroundImg="accessories.jpg"
        leftButtomText="Shop Now"
      />
    </Container>
  );
};

export default Home;
const Container = styled.div`
  height: 100vh;
`;
