import { cache } from "react";
import { getApps, initializeApp } from "firebase/app";
import { doc, getDoc, getFirestore } from "firebase/firestore/lite";
import { seedContent } from "@/content/seed";
import { normalizePortfolioContent } from "@/content/normalize";
import { firebaseConfig } from "./config";
import type { PortfolioContent } from "@/types/portfolio";

function hasFirebaseConfig() {
  return Boolean(
    firebaseConfig.apiKey &&
    firebaseConfig.authDomain &&
    firebaseConfig.projectId &&
    firebaseConfig.storageBucket,
  );
}

export const getPortfolioContent = cache(
  async (): Promise<PortfolioContent> => {
    if (!hasFirebaseConfig()) return seedContent;

    try {
      const appName = "portfolio-server";
      const app =
        getApps().find((candidate) => candidate.name === appName) ??
        initializeApp(firebaseConfig, appName);
      const snapshot = await getDoc(
        doc(getFirestore(app), "portfolio", "main"),
      );

      if (!snapshot.exists()) return seedContent;

      const fields = snapshot.data();
      delete fields.updatedAt;
      return normalizePortfolioContent(fields as Partial<PortfolioContent>);
    } catch (error) {
      console.error("Could not load portfolio content from Firestore.", error);
      return seedContent;
    }
  },
);
