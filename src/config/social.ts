import type { SocialLink } from "../types";

export const SOCIALS: SocialLink[] = [
    {
        name: "Github",
        href: "https://github.com/narenp12",
        linkTitle: `Follow Naren Prakash on Github`,
        isActive: true,
    },
    {
        name: "Mail",
        href: "mailto:narenprax@gmail.com",
        linkTitle: `Send an email to Naren`,
        isActive: true,
    },
    {
        name: "Google Scholar",
        href: "", // TODO: add your Google Scholar profile URL
        linkTitle: "Naren Prakash on Google Scholar",
        isActive: false,
    },
    {
        name: "ORCID",
        href: "https://orcid.org/0009-0006-6399-6935",
        linkTitle: `Naren Prakash on ORCID`,
        isActive: true,
    },
    {
        name: "LinkedIn",
        href: "https://www.linkedin.com/in/naren-p/",
        linkTitle: `Naren Prakash on LinkedIn`,
        isActive: true,
    },
];

export const SOCIAL_ICONS: Record<string, string> = {
    Github: "Github",
    Mail: "Mail",
    Linkedin: "LinkedIn",
    "Google Scholar": "GoogleScholar",
    ORCID: "ORCID",
    RSS: "RSS",
};
