// style.tsx
import { IconButton, styled, TableCell, TableContainer } from "@mui/material";
// import { Visibility, Edit, Delete } from '@mui/icons-material';

export const TableWrapper = styled(TableContainer)(() => ({
  backgroundColor: "transparent",
}));

export const HeaderCell = styled(TableCell)(() => ({
  fontFamily: "Keep Calm Medium",
}));

export const BodyCell = styled(TableCell)`
  color: #555;
`;

export const IconButtonWrapper = styled(IconButton)`
  margin-left: 10px;
  &:hover {
    opacity: 0.8;
  }
`;

export const ActionIconWrapper = styled("div")`
  display: flex;
  justify-content: space-between;
  padding-left: 10px;
`;
