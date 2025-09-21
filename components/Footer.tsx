import React from "react";
import Container from "./Container";
import FooterTop from "./FooterTop";
import Logo from "./Logo";
import SocailMedia from "./SocailMedia";
import { SubText, SubTitle } from "./ui/text";
import { categoriesData, quickLinksData } from "@/constants/data";
import Link from "next/link";
import { Input } from "./ui/input";
import { Button } from "./ui/button";

const Footer = () => {
  return (
    <footer className="bg-white border-t">
      <Container>
        <FooterTop />
        <div className="grid py-12 grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="space-y-4">
            <Logo />
            <SubText>
              Discover curated furniture collections at Shopcart, blending style
              and comfort to elevate your living spaces.
            </SubText>
            <SocailMedia
              className="text-darkColor/60"
              iconClassName="border-darkColor/60 hover:border-shop_light_green hover:text-shop_dark_green"
              tooltipClassName="bg-darkColor/60 text-white"
            />
          </div>
          <div>
            <SubTitle>
              Quick Links
              <ul className="space-y-3 mt-4 ">
                {quickLinksData?.map((item) => (
                  <li key={item?.title}>
                    <Link
                      href={item?.href}
                      className="hover:text-shop_light_green hoverEffect font-medium"
                    >
                      {item?.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </SubTitle>
          </div>
          <div>
            <SubTitle>
              Categories
              <ul className="space-y-3 mt-4 ">
                {categoriesData?.map((item) => (
                  <li key={item?.title}>
                    <Link
                      href={`/category/${item?.href}`}
                      className="hover:text-shop_light_green hoverEffect font-medium"
                    >
                      {item?.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </SubTitle>
          </div>
          <div className="space-y-4">
            <SubTitle>News letter</SubTitle>
            <SubText>
              Subscribe to our newsletter to get the latest updates on new
            </SubText>
            <form className="space-y-3">
              <Input placeholder="Enter your email" type="email" />
              <Button className="w-full">Subscripbe</Button>
            </form>
          </div>
        </div>
        <div className="py-6 border-t text-center text-sm text-gray-600">
          <div>
            © {new Date().getFullYear()} <Logo className="text-sm" />. All
            rights reserved.
          </div>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
