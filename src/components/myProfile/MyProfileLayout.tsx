// "use client";
// import React, { useState } from "react";
// import ProfilePhotoSection from "./ProfilePhotoSection";
// import PersonalInformationSection from "./PersonalInformationSection";
// import ProfileEditModal from "./ProfileEditModal";
// import { Button } from "@/components/ui/button";
// import { FiEdit3 } from "react-icons/fi";
import MyProfile from "./MyProfile";

function MyProfileLayout() {
  // const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  // const handleEditClick = () => {
  //   setIsEditModalOpen(true);
  // };

  // const handleCloseModal = () => {
  //   setIsEditModalOpen(false);
  // };

  return (
    <div>
      {/* <div className="flex items-center justify-end">
        <Button
          variant="outline"
          className="bg-transparent"
          onClick={handleEditClick}
        >
          <FiEdit3 size={15} />
        </Button>
      </div>
      <ProfilePhotoSection />
      <PersonalInformationSection /> */}
      {/* Profile Edit Modal */}
      {/* <ProfileEditModal isOpen={isEditModalOpen} onClose={handleCloseModal} /> */}
      <MyProfile />
    </div>
  );
}

export default MyProfileLayout;
