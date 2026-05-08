import React from "react";
import { getUsers, getUsersById } from "../lib/data";
import UsersTable from "../components/UsersTable";
import { createUser, deleteUser } from "../lib/actions";
import AddUserModal from "../components/AddUserModal";

const UsersPage = async () => {
  const users = await getUsers();
  return (
    <div className="w-6xl mx-auto">
      <div className="flex justify-between py-7">
        <h2>Users Management:{users.length}</h2>
        <div className="mr-52">
          <AddUserModal createUserActions={createUser}></AddUserModal>
        </div>
      </div>
      <UsersTable users={users} deleteUserAction={deleteUser}></UsersTable>
    </div>
  );
};

export default UsersPage;
