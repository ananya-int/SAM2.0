import React from "react";
import { InputAdornment } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import {
  RefreshButton,
  SearchBarContainer,
  SearchTextField,
  searchIconStyles,
} from "./ClientListComponentStyle";
import CachedIcon from "@mui/icons-material/Cached";

interface SearchBarProps {
  searchValue: string;
  onSearchChange: (value: string) => void;
  placeholder?: string;
}

const SearchBar: React.FC<SearchBarProps> = ({
  searchValue,
  onSearchChange,
  placeholder = "Search",
}) => {
  return (
    <SearchBarContainer>
      <SearchTextField
        fullWidth
        variant="outlined"
        size="small"
        placeholder={placeholder}
        value={searchValue}
        onChange={(e) => onSearchChange(e.target.value)}
        slotProps={{
          input: {
            endAdornment: (
              <InputAdornment position="end">
                <SearchIcon sx={searchIconStyles} />
              </InputAdornment>
            ),
          },
        }}
      />
      <RefreshButton>
        <CachedIcon />
      </RefreshButton>
    </SearchBarContainer>
  );
};

export default SearchBar;
