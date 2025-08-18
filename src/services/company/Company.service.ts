import axiosInstance from "../../libs/api/http";

import { AxiosError } from "axios";

const orgUrl = "api/org";

//Add Company
export const addCompany = async (
  params: companyPayload,
): Promise<addCompanyResponse> => {
  try {
    const apiResponse = await axiosInstance.post(
      `${orgUrl}/addcompany`,
      params,
    );
    return apiResponse.data as addCompanyResponse;
  } catch (error) {
    const axiosError = error as AxiosError;
    return {
      statusCode: axiosError.response?.status || 500,
      message: "An error occurred while adding the company.",
    };
  }
};

//Get Company
export const getCompanyById = async (
  id: string | number,
): Promise<addCompanyResponse> => {
  try {
    const apiResponse = await axiosInstance.get(`${orgUrl}/getcompany/${id}`);
    return apiResponse.data as addCompanyResponse;
  } catch (error) {
    const axiosError = error as AxiosError;
    return {
      statusCode: axiosError.response?.status || 500,
      message: "An error occurred while fetching company details",
    };
  }
};

//Update Company
export const updateCompanyById = async (
  body: object,
): Promise<addCompanyResponse> => {
  try {
    const apiResponse = await axiosInstance.put(
      `${orgUrl}/updatecompany`,
      body,
    );
    return apiResponse.data as addCompanyResponse;
  } catch (error) {
    const axiosError = error as AxiosError;
    return {
      statusCode: axiosError.response?.status || 500,
      message: "An error occurred while fetching company details",
    };
  }
};
