import axios, { type AxiosProgressEvent } from 'axios';

class UploadApi {
  public async uploadPhoto(
    presignedUrl: string,
    data: File,
    onUploadProgress: (event: AxiosProgressEvent) => void,
  ) {
    await axios.put(presignedUrl, data, {
      headers: {
        'Content-Type': '',
      },
      onUploadProgress,
    });
  }
}

export const uploadApi = new UploadApi();
