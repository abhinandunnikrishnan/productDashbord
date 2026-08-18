import React from 'react'
import { FaSearch } from "react-icons/fa";
function SearchBar({searchKey,setSearchKey,placeholder}) {
  return (
    <div className="position-relative w-100">

      <input
        type="text"
        value={searchKey}
        onChange={(e) => setSearchKey(e.target.value)}
        placeholder={placeholder}
        className="form-control"
      />

      <FaSearch
        style={{
          position: "absolute",
          right: "15px",
          top: "12px"
        }}
      />

    </div>
  )
}

export default SearchBar