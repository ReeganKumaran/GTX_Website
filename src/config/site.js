import { Facebook, Linkedin, Twitter, Youtube } from "lucide-react";

export const company = {
  name: "Gravitorix",
  email: "contact@gravitorix.com",
  phone: "+91 73490 12242",
  address:
    "Gravitorix Private Limited Company, 85, Kadalaiyur Rd, Kovilpatti, Tamil Nadu 628501",
};

// Add the profile URL to show the matching icon in the footer.
// Entries without a URL are not rendered, so the footer never has dead links.
export const socialLinks = [
  { label: "Facebook", icon: Facebook, href: "" },
  { label: "Twitter", icon: Twitter, href: "" },
  { label: "LinkedIn", icon: Linkedin, href: "" },
  { label: "YouTube", icon: Youtube, href: "" },
];

// Sections of the home page, in the order they appear on it.
export const sectionLinks = [
  { id: "home", label: "Home" },
  { id: "about", label: "About us" },
  { id: "services", label: "Services" },
];
