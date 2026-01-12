import PocketBase from "pocketbase";

const pb = new PocketBase("/");

// Enable auto cancellation for duplicate requests
pb.autoCancellation(false);

export default pb;

// Helper functions
export const getImageUrl = (record, filename) => {
  if (!record || !filename) return "";
  // With proxy, baseUrl is relative to origin, but SDK handles it?
  // pb.baseUrl might be empty string or "/".
  // If pb is init with "/", baseUrl is "/".
  // Image URL should be: /api/files/collection/id/filename
  return `${pb.baseUrl}api/files/${record.collectionId}/${record.id}/${filename}`;
};

export const formatPrice = (price) => {
  return new Intl.NumberFormat("vi-VN", {
    style: "currency",
    currency: "VND",
  }).format(price);
};
