import { ROLES } from "../utils/roleConfig";

export const MOCK_USERS = [
  {
    id: "u1",
    name: "Ali Khan",
    email: "candidate@talentai.com",
    password: "123456",
    role: ROLES.CANDIDATE,
    title: "Frontend Developer",
  },
  {
    id: "u2",
    name: "Sara Ahmed",
    email: "recruiter@talentai.com",
    password: "123456",
    role: ROLES.RECRUITER,
    title: "HR Manager",
  },
  {
    id: "u3",
    name: "Admin User",
    email: "admin@talentai.com",
    password: "123456",
    role: ROLES.ADMIN,
    title: "Platform Administrator",
  },
];