
export interface PowerApiResponse {
  properties: {
    parameter: {
      T2M_MAX: Record<string, number>;
      T2M_MIN: Record<string, number>;
      ALLSKY_SFC_SW_DWN: Record<string, number>;
      RH2M: Record<string, number>;
      PS: Record<string, number>;
      WS10M: Record<string, number>;
    };
  };
}