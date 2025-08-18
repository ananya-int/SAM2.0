import styled from "styled-components";
export const ResizeContainer = styled.div(() => ({
  position: "absolute",
  // top: '110%',
  left: "-1%",
  transform: "translateY(-50%)",
  "z-index": "100",
  " & .img": {
    marginTop: "0",
    width: "44px",
    height: "44px",
    cursor: "pointer",
  },
}));
