import axiosInstance from "../../libs/api/http";

import { AxiosError } from "axios";

const orgUrl = "api/org";

//Add Company
export const addCompany = async (
  params: companyPayload
): Promise<addCompanyResponse> => {
  try {
    const apiResponse = await axiosInstance.post(
      `${orgUrl}/addcompany`,
      params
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
  id: string | number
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
  body: object
): Promise<addCompanyResponse> => {
  try {
    const apiResponse = await axiosInstance.put(
      `${orgUrl}/updatecompany`,
      body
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

// Get All Company List
export const getAllCompanyList =
  async (): Promise<getAllCompanyListResponse> => {
    try {
      const apiResponse = await axiosInstance.get(`${orgUrl}/getallcompany`);
      // console.log("Raw API Response:", apiResponse.data);
      // console.log("Raw API Response type:", typeof apiResponse.data);
      // console.log(
      //   "Raw API Response keys:",
      //   Object.keys(apiResponse.data || {})
      // );
      // console.log("Raw statusCode:", apiResponse.data?.statusCode);
      // console.log("Raw companyData:", apiResponse.data?.companyData);

      // Check if API returns an array or direct object
      let responseData;
      if (Array.isArray(apiResponse.data)) {
        // console.log("API returned array, using first element");
        responseData = apiResponse.data[0];
      } else {
        // console.log("API returned object directly");
        responseData = apiResponse.data;
      }

      return {
        statusCode: responseData?.statusCode || 200,
        message: responseData?.message || "Success",
        companyData: responseData?.companyData || [],
      } as getAllCompanyListResponse;
    } catch (error) {
      const axiosError = error as AxiosError;
      console.error("API Error:", axiosError);
      return {
        statusCode: axiosError.response?.status || 500,
        message: "An error occurred while fetching company list",
        companyData: [],
      };
    }
  };
