export interface TrackType {
  id: string;
  type: string;
  attributes: {
    title: string;
    user: {
      id: string;
      name: string;
    };
    addedAt: string;
    attachments: Array<{
      url: string;
      contentType: string;
      originalName: string;
      fileSize: number;
    }>;
    images: {
      main: Array<{
        url: string;
        type: string;
        width: number;
        height: number;
      }>;
    };
    likesCount: number;
    isPublished: boolean;
    lyrics?: string;
  };
}
