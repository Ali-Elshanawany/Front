export interface IGenericResponse<TResult>{
  message: string;
  statusCode: number;
  redirectUrl: string;
  data: TResult;
}

export interface PaginatedDataDto<TResult>{
  Page: number;
  Size: number;
  Count: number;
  PaginatedData: TResult;
}
