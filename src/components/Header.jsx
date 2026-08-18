import React from 'react'
import {AppBar,Box,Toolbar,Typography} from "@mui/material";
import { Link } from "react-router-dom";
import { FaStore } from "react-icons/fa";
function Header() {
  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar
        position="static"
        sx={{ backgroundColor: "black" }}
      >
        <Toolbar>

          <FaStore
            size={30}
            color="white"
            style={{ marginRight: "15px" }}
          />

          <Typography
            variant="h5"
            component="div"
            sx={{
              flexGrow: 1,
              fontFamily: "Poppins"
            }}
          >
            <Link
              to="/"
              className="text-light text-decoration-none"
            >
              Shop Manager
            </Link>
          </Typography>

          <Link
            to="/"
            className="text-light text-decoration-none mx-3"
          >
            DASHBOARD
          </Link>

          <Link
            to="/products"
            className="text-light text-decoration-none mx-3"
          >
            PRODUCTS
          </Link>

          <Link
            to="/order"
            className="text-light text-decoration-none mx-3"
          >
            ORDERS
          </Link>

        </Toolbar>
      </AppBar>
    </Box>
  )
}

export default Header