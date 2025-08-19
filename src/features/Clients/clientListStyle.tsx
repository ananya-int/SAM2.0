import styled from "styled-components";

export const ClientContainer = styled.div`
  width: 100%;
  padding: 20px;
  background-color: #ffffff;
  min-height: 50vh;
`;

export const Title = styled.h1`
  font-family: "Keep Calm Medium";
  font-size: 28px;
  font-weight: 500;
  line-height: 34px;
  text-align: left;
  margin-top: 0;
  margin-bottom: 24px;
  color: #333333;
`;

export const HeaderSection = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
  gap: 16px;
  padding: 0 4px;

  @media (max-width: 768px) {
    flex-direction: column;
    align-items: stretch;
    gap: 16px;
  }

  @media (max-width: 480px) {
    flex-direction: column;
    align-items: stretch;
    gap: 12px;
  }
`;

export const SearchSection = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  flex: 1;
  min-width: 0;
`;

export const TableSection = styled.div`
  margin-top: 16px;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.12);
`;

export const BorderLine = styled.div`
  width: 100%;
  height: 1px;
  margin-top: 0;
  margin-bottom: 24px;
  background-color: #eaecf0;
  transition: width 0.3s ease;
`;
