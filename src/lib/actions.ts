"use server";

import { z } from "zod";
import { packageRecommendation, PackageRecommendationInput } from '@/ai/flows/package-recommendation';

const inquirySchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters." }),
  email: z.string().email({ message: "Please enter a valid email." }),
  phone: z.string().optional(),
  travelDate: z.date({
    required_error: "A date of travel is required.",
  }),
  destination: z.string({
    required_error: "Please select a destination.",
  }),
  message: z.string().min(10, {
    message: "Message must be at least 10 characters.",
  }),
});

export type InquiryState = {
  errors?: {
    name?: string[];
    email?: string[];
    phone?: string[];
    travelDate?: string[];
    destination?: string[];
    message?: string[];
  };
  message?: string | null;
};

export async function submitInquiry(
  prevState: InquiryState,
  formData: FormData
) {
  const validatedFields = inquirySchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    phone: formData.get("phone"),
    travelDate: new Date(formData.get("travelDate") as string),
    destination: formData.get("destination"),
    message: formData.get("message"),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: "Validation failed. Please check your input.",
    };
  }

  // Here you would typically save the data to a database like Firestore.
  // For this example, we'll just log it to the console.
  console.log("New inquiry submitted:", validatedFields.data);

  return { message: "Your inquiry has been sent successfully! We will get back to you shortly." };
}

export async function getPackageRecommendations(input: PackageRecommendationInput) {
  try {
    const result = await packageRecommendation(input);
    return { success: true, recommendations: result.recommendations };
  } catch (error) {
    console.error("AI recommendation failed:", error);
    return { success: false, error: "Failed to get recommendations." };
  }
}
