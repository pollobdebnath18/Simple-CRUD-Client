import { updateUser } from "@/app/lib/actions";
import { getUsersById } from "@/app/lib/data";
import { Button, Input, Label, TextField } from "@heroui/react";
import React from "react";

const UserEditPage = async ({ params }) => {
  const { userId } = await params;
  console.log(userId);
  const user = await getUsersById(userId);
  console.log(user);

  const updateUserWrapper = async (formData) => {
    "use server";
    return updateUser(userId, formData);
  };

  return (
    <div className="w-6xl mx-auto my-8">
      <h2>Update User Information</h2>
      <div className="w-1/2 mx-auto mt-5">
        <form
          action={updateUserWrapper}
          id="add-user-form"
          className="flex flex-col gap-4"
        >
          <TextField
            className="w-full"
            name="name"
            type="text"
            defaultValue={`${user?.name}`}
          >
            <Label>Name</Label>
            <Input placeholder="Enter user name" />
          </TextField>
          <TextField
            className="w-full"
            name="email"
            type="email"
            defaultValue={`${user?.email}`}
          >
            <Label>Email</Label>
            <Input placeholder="Enter user email" />
          </TextField>
          <TextField
            className="w-full"
            name="role"
            type="text"
            defaultValue={`${user?.role}`}
          >
            <Label>Role</Label>
            <Input placeholder="Enter user role" />
          </TextField>

          <Button variant="secondary">Cancel</Button>
          <Button type="submit" form="add-user-form">
            Update User
          </Button>
        </form>
      </div>
    </div>
  );
};

export default UserEditPage;
