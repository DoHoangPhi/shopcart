import React from "react";
import Container from "./Container";
import Logo from "./Logo";
import HeaderMenu from "./HeaderMenu";
import SeachBar from "./SeachBar";
import CartIcon from "./CartIcon";
import FavoriteButton from "./FavoriteButton";

const Header = () => {
  return (
    <header className="bg-white py-5 border-b border-b-black/20">
      <Container className="flex items-center justify-between">
        <Logo />
        <HeaderMenu />
        <div className="w-auto md:w-1/3 flex items-center justify-end gap-5">
          <SeachBar />
          <CartIcon />
          <FavoriteButton />
        </div>
      </Container>
    </header>
  );
};

export default Header;
