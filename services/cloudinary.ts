import {
  CLOUDINARY_CLOUDNAME,
  CLOUDINARY_UPLOAD_PRESET,
} from "@/app/constants/general";

export async function uploadImageToCloudinary(
  imageUri: string,
  options: { uploadPreset: string; cloudName: string; fileName: string },
): Promise<any> {
  try {
    const { uploadPreset, cloudName, fileName } = options;
    // Create a FormData object to send the image file
    const formData = new FormData();
    formData.append("file", {
      uri: imageUri,
      type: "image/jpeg",
      name: "upload.jpg",
    } as any);
    formData.append("upload_preset", uploadPreset);

    const response = await fetch(
      `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
      {
        method: "POST",
        body: formData,
      },
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error?.message || "Image upload failed");
    }

    return data;
  } catch (error) {
    console.error("Cloudinary upload error:", error);
    throw error;
  }
}

export const uploadImage = async (image: string, fileName: string) => {
  try {
    const response = await uploadImageToCloudinary(image, {
      uploadPreset: CLOUDINARY_UPLOAD_PRESET!,
      cloudName: CLOUDINARY_CLOUDNAME!,
      fileName: fileName || "upload.jpg",
    });
    return response.secure_url;
  } catch (error) {
    return {
      error:
        (error as Error)?.message || "Image upload failed. Please try again.",
    };
    console.error("Upload failed:", error);
  }
};
