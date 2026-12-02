import { Copyright } from "lucide-react";
import SocialLinks from "./SocialLinks";

const currentDate = new Date().getFullYear();

type FooterProps = {};

const Footer = ({}: FooterProps) => {
  return (
    <footer className="text-center text-(--text-color)/60 bg-(--text-color)/10 py-5 mt-20">
      <SocialLinks />

      <code>
        Created by Elad Reuveny | <Copyright className="inline w-4 h-4" /> {currentDate} All Rights
        Reserved
      </code>
    </footer>
  );
};

export default Footer;
