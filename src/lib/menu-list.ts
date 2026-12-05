export type MenuItem = {
  url: string;
  name: string;
};

export const menuList: MenuItem[] = [
  { url: "/products", name: "Product" },
  { url: "/about", name: "About" },
  { url: "/contact", name: "Contact" },
  { url: "/policy", name: "Policy" },
];