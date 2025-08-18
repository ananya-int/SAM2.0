import React from "react";
import ContentWrapper from "../../components/ContentWrapper";
import { useSidebar } from "../../contexts/SidebarContext";
import { DashboardContainer } from "./styles";

const Dashboard = () => {
  const { expanded } = useSidebar();
  return (
    <ContentWrapper>
      <DashboardContainer expanded={expanded} />
    </ContentWrapper>
  );
};

export default Dashboard;
