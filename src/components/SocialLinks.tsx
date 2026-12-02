import type React from "react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";

type Link = {
  title: string;
  url: string;
  Icon: React.ReactElement;
};

const socialLinks: Link[] = [
  {
    title: "GitHub Profile",
    url: "https://github.com/EladReuveny",
    Icon: <FaGithub className="size-8" />,
  },
  {
    title: "LinkedIn Profile",
    url: "https://www.linkedin.com/in/eladreuveny/",
    Icon: <FaLinkedinIn className="size-8" />,
  },
];

type SocialLinksProps = {};

const SocialLinks = ({}: SocialLinksProps) => {
  return (
    <div className="flex justify-center items-center gap-3 mb-3 text-(--primary-color)">
      {socialLinks.map((link, i) => (
        <a
          key={`social-link-${i}`}
          href={link.url}
          target="_blank"
          title={link.title}
          className="flex items-center justify-center w-14 h-14 border-2 border-(--primary-color) rounded-full text-3xl hover:text-(--bg-color) hover:bg-(--primary-color) hover:-translate-y-1 hover:shadow-[0_0_25px_0px_var(--primary-color)]"
        >
          {link.Icon}
        </a>
      ))}
    </div>
  );
};

export default SocialLinks;
