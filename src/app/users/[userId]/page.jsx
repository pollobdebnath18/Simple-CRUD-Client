import { getUsersById } from "@/app/lib/data";
import React from "react";

const UserDetailsPage = async ({ params }) => {
  const { userId } = await params;
  console.log(userId, "userId");
  const user = await getUsersById(userId);
  console.log(user, "userid for DDetails");
  return (
    <div className="w-5xl mx-auto my-12 p-8">
      <div className="flex flex-col items-center border border-gray-600 py-12">
        <h2 className="text-2xl font-bold ">User Name : {user.name}</h2>
        <p>User Email : {user.email}</p>
        <p>user Role : {user.role}</p>
      </div>
    </div>
  );
};

export default UserDetailsPage;
