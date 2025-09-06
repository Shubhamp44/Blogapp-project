import conf from '../conf/conf.js';
import { Client, Databases, Query, Storage, ID } from 'appwrite';

class Service {
  constructor() {
    this.client = new Client()
      .setEndpoint(conf.appwriteUrl)
      .setProject(conf.appwriteProjectId);

    this.databases = new Databases(this.client);
    this.bucket = new Storage(this.client);
  }

  // Fetch all active posts
  async getPosts() {
    try {
      const response = await this.databases.listDocuments(
        conf.appwriteDatabaseId,
        conf.appwriteCollectionId,
        [Query.equal('status', 'active')]
      );
      return { success: true, data: response.documents }; // ✅ हमेशा "data" key
    } catch (error) {
      console.error('Error fetching posts:', error);
      return { success: false, error };
    }
  }

  // Optional: file upload
  async uploadFile(file) {
    try {
      const response = await this.bucket.createFile(
        conf.appwriteBucketId,
        ID.unique(),
        file
      );
      return { success: true, data: response };
    } catch (error) {
      console.error('File upload failed:', error);
      return { success: false, error };
    }
  }
}

const service = new Service();
export default service;
