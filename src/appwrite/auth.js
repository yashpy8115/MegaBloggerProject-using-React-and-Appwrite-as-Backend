import conf from "../conf/conf";
import { Client, Account, ID } from "appwrite";

export class AuthService {
  client = new Client();
  account;

  constructor() {
    this.client
      .setEndpoint(conf.appwriteUrl)
      .setProject(conf.appwriteProjectId);
    this.account = new Account(this.client);
  }

  // 1. SIGN UP (Create Account)
  // Note: We use arrow functions to ensure 'this' always refers to the class instance
  createAccount = async ({ email, password, name }) => {
    try {
      const userAccount = await this.account.create(
        ID.unique(),
        email,
        password,
        name,
      );

      if (userAccount) {
        // Feature: Auto-login after successful creation
        return this.login({ email, password });
      } else {
        return userAccount;
      }
    } catch (error) {
      console.error("Appwrite service :: createAccount :: error", error);
      throw error;
    }
  };

  // 2. LOG IN (Create Session)
  login = async ({ email, password }) => {
    try {
      // Usually we use createEmailPasswordSession for standard login
      return await this.account.createEmailPasswordSession(email, password);
    } catch (error) {
      console.error("Appwrite service :: login :: error", error);
      throw error;
    }
  };

  // 3. GET CURRENT USER (Check Auth Status)
  getCurrentUser = async () => {
    try {
      return await this.account.get();
    } catch (error) {
      // This is expected if no user is logged in - a 401 is normal for guests
      // We just return null below instead of crashing
      // Only log in development if needed for debugging
      // console.log("Appwrite :: getCurrentUser :: No active session");
    }
    return null;
  };

  // 4. LOG OUT (Delete Session)
  logout = async () => {
    try {
      // deleteSessions() deletes all the active session even from tab
      await this.account.deleteSessions();
    } catch (error) {
      console.error("Appwrite service :: logout :: error", error);
      throw error;
    }
  };
}

const authService = new AuthService();

export default authService;
