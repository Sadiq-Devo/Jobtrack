export type ApplicationStatus =
  | "Applied"
  | "In Review"
  | "Interview"
  | "Follow up"
  | "Offer"
  | "Rejected";

export type JobApplication = {
  id: string;
  company: string;
  jobTitle: string;
  appliedOn: string;
  status: ApplicationStatus;
};
