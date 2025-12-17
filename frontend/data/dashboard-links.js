import { ACCOUNT_TYPE } from './../src/utils/constants';

export const sidebarLinks = [
  {
    id: 1,
    name: "My Profile",
    path: "/dashboard/my-profile",
    icon: "VscAccount",
  },
  {
    id: 2,
    name: "Dashboard",
    path: "/dashboard/instructor",
    type: ACCOUNT_TYPE.INSTRUCTOR,
    icon: "VscDashboard",
  },
  {
    id: 3,
    name: "My Courses",
    path: "/dashboard/my-courses",
    type: ACCOUNT_TYPE.INSTRUCTOR,
    icon: "VscVm",
  },
  {
    id: 4,
    name: "Add Course",
    path: "/dashboard/add-course",
    type: ACCOUNT_TYPE.INSTRUCTOR,
    icon: "VscAdd",
  },
  {
    id: 5,
    name: "Enrolled Courses",
    path: "/dashboard/enrolled-courses",
    type: ACCOUNT_TYPE.STUDENT,
    icon: "VscMortarBoard",
  },
  {
    id: 6,
    name: "Purchase History",
    path: "/dashboard/purchase-history",
    type: ACCOUNT_TYPE.STUDENT,
    icon: "VscHistory",
  },

  {
    id: 7,
    name: "chat",
    path: "/dashboard/chat",
    type: ACCOUNT_TYPE.STUDENT,
    icon: "VscComment",
  },

  {
    id: 8,
    name: "chat with student",
    path: "/dashboard/chat",
    type: ACCOUNT_TYPE.INSTRUCTOR,
    icon: "VscComment",
  },


  {
    id: 9,
    name: "calendar",
    path: "/dashboard/calendar",
    type: ACCOUNT_TYPE.INSTRUCTOR,
    icon: "VscMortarBoard",
  },
  {
    id: 10,
    name: "calendar",
    path: "/dashboard/calendar",
    type: ACCOUNT_TYPE.STUDENT,
    icon: "VscMortarBoard",
  },

  {
    id: 11,
    name: "refund",
    path: "/dashboard/refund",
    type: ACCOUNT_TYPE.STUDENT,
    icon: "VscMortarBoard",
  },


];
