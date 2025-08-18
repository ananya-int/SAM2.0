import React from "react";
import ContentWrapper from "../../components/ContentWrapper";
import { useSidebar } from "../../contexts/SidebarContext";
import { HomeContainer } from "./styles";
/**
 * Home Component
 * @returns JSX.Element
 */
const Home = () => {
  const { expanded } = useSidebar();
  return (
    <div>
      <ContentWrapper>
        <HomeContainer expanded={expanded} />
      </ContentWrapper>
    </div>
  );
};

export default Home;
