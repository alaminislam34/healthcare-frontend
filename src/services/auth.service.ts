import { httpClient } from "@/lib/axios/httpClient";

const getDoctors = async () => {
  try {
    const doctors = await httpClient.get("/doctors");
    return doctors;
  } catch (error) {
    console.error("Error fetching doctors:", error);
    throw error;
  }
};
