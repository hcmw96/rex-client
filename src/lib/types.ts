import type { PackageId } from "@/lib/packages";

export interface OnboardingData {
  businessName: string;
  businessUrl: string;
  address: string;
  phone: string;
  gbpUrl: string;
  serviceDescription: string;
  idealCustomer: string;
  areaServed: string;
  competitorUrls: string[];
  keywords: string[];
  selectedPackage: PackageId;
  startDate: string;
  googleSearchConnected: boolean;
  googleBusinessConnected: boolean;
}

export const INITIAL_ONBOARDING_DATA: OnboardingData = {
  businessName: "",
  businessUrl: "",
  address: "",
  phone: "",
  gbpUrl: "",
  serviceDescription: "",
  idealCustomer: "",
  areaServed: "",
  competitorUrls: [""],
  keywords: [""],
  selectedPackage: "get_chosen",
  startDate: new Date().toISOString().split("T")[0],
  googleSearchConnected: false,
  googleBusinessConnected: false,
};

export const ONBOARDING_STEPS = 8;
