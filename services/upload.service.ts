import * as FileSystem from "expo-file-system";
import { loader } from "@/libs/loader";
import ApiService from "@/services/api.service";

export class UploadService extends ApiService {
  async uploadProfile(fileUri: string, parameters?: any) {
    if (!fileUri) return;

    loader.show("profile");
    const { body } = await FileSystem.uploadAsync(
      `${this.baseURL}/user-profiles/profile-pix/me`,
      fileUri,
      {
        fieldName: "profilePix",
        httpMethod: "PUT",
        uploadType: FileSystem.FileSystemUploadType.MULTIPART,
        headers: {
          // ...(await this.headers()),
        },
        parameters,
      },
    );
    loader.hide("profile");
    return JSON.parse(body);
  }
  async uploadDocuments(
    uri: string,
    {
      url,
      httpMethod,
      fieldName,
      parameters,
    }: {
      httpMethod: FileSystem.FileSystemUploadOptions["httpMethod"];
      url: string;
      parameters?: { [key: string]: any };
      fieldName?: string;
      [key: string]: any;
    },
  ) {
    const { body } = await FileSystem.uploadAsync(
      `${this.baseURL}/${url}`,
      uri,
      {
        fieldName: fieldName || "file",
        httpMethod: httpMethod || "POST",
        // uploadType: FileSystem.FileSystemUploadType.MULTIPART,
        headers: {
          ...(await this.headers()),
        },
        parameters,
      },
    );
    return JSON.parse(body);
  }
  async getDocumentPath(fileUri: string) {
    return `${this.baseURL}/file${fileUri}`;
  }

  async getDocuments(params?: any) {
    try {
      const url = new URLSearchParams(params).toString();
      const { data } = await this.$http.get(`/upload-document?${url}`);
      return data;
    } catch (e) {
      return [];
    }
  }

  async deleteDocument(payload: any) {
    const { data } = await this.$http.delete(
      `claims/${payload.id}/document?url=${payload.url}`,
      payload,
    );
    return data;
  }
}

export default new UploadService();
