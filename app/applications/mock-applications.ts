export type ApplicationStatus =
  | "Applied"
  | "In Review"
  | "Interview"
  | "Follow up"
  | "Offer"
  | "Rejected";

export type JobApplication = {
  company: string;
  jobTitle: string;
  appliedOn: string;
  status: ApplicationStatus;
};

export const mockApplications: JobApplication[] = [
  {
    company: "Volvo Cars",
    jobTitle: "Frontend Developer",
    appliedOn: "May 20, 2025",
    status: "Interview",
  },
  {
    company: "Spotify",
    jobTitle: "Junior Web Developer",
    appliedOn: "May 16, 2025",
    status: "Applied",
  },
  {
    company: "Klarna",
    jobTitle: "React Developer",
    appliedOn: "May 12, 2025",
    status: "Follow up",
  },
  {
    company: "H&M Group",
    jobTitle: "Frontend Engineer",
    appliedOn: "May 8, 2025",
    status: "Rejected",
  },
  {
    company: "Polestar",
    jobTitle: "Core UI Developer",
    appliedOn: "May 3, 2025",
    status: "Applied",
  },
];
